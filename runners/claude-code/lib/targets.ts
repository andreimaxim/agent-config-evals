import path from "node:path";
import { EVALS_DIR, RESULTS_DIR, exists, hashPaths, readJsonl } from "./fs.ts";
import { pluginDir, targetPaths } from "./staging.ts";

export interface EvalCase {
  id: string;
  category: string;
  prompt: string;
  fixture?: string;
  setupCommand?: string;
  maxBudgetUsd?: number;
  timeoutMs?: number;
  expectActivated: boolean;
  allowEdits?: boolean;
  allowedTools?: string[];
  requiredChangedFiles?: string[];
  allowedChangedFiles?: string[];
  requiredReads?: string[];
  verifyCommand?: string;
  forbidUrls?: boolean;
  expectedPatterns?: string[];
  expected?: string;
}

export interface EvalTarget {
  kind: "skills" | "agents";
  name: string;
  key: string;
  sourcePath: string;
  snapshotSource: string;
  targetDir: string;
  resultsDir: string;
  casesPath: string;
  judgePath: string;
  fixturesDir: string;
  cases: EvalCase[];
}

// Only fixture tasks use the Claude runner's cases and judge format.
const suites = [
  ["skills", "building-agents", "designing-agents"],
  ["skills", "building-skills", "designing-skills"],
  ["skills", "explaining-code", "explaining-code-changes"],
  ["skills", "naming-things", "choosing-names"],
  ["skills", "plain-writing", "writing-for-readers"],
  ["skills", "proving-changes", "verifying-a-change"],
  ["skills", "shaping", "preparing-a-technical-plan"],
  ["skills", "workflow", "implementing-a-plan"],
  ["skills", "writing-prompts", "writing-instructions"],
  ["agents", "implementer", "implementing-a-change"],
  ["agents", "reviewer", "reviewing-a-change"],
] as const;

export function listTargets(): Omit<EvalTarget, "cases">[] {
  const source = pluginDir();
  return suites.map(([kind, name, task]) => {
    const key = `${kind}/${name}`;
    const targetDir = path.join(EVALS_DIR, key, task);
    return {
      kind, name, key, targetDir,
      ...targetPaths(source, { kind, name }),
      resultsDir: path.join(RESULTS_DIR, key),
      casesPath: path.join(targetDir, "cases.jsonl"),
      judgePath: path.join(targetDir, "judge.md"),
      fixturesDir: path.join(targetDir, "fixtures"),
    };
  });
}

export async function loadTarget(key: string, task?: string): Promise<EvalTarget> {
  const all = listTargets();
  const target = all.find((t) => t.key === key && (task === undefined || path.basename(t.targetDir) === task));
  if (!target) {
    if (task !== undefined) {
      throw new Error(`No Claude fixture suite for ${key}/${task}. See bin/eval --help or runners/amp/README.md for manual tasks.`);
    }
    throw new Error(
      `Unknown target "${key}". Available: ${all.map((t) => t.key).join(", ") || "(none)"}`,
    );
  }
  if (!(await exists(target.judgePath))) throw new Error(`Missing file for ${key}: ${target.judgePath}`);
  const cases = await readJsonl<EvalCase>(target.casesPath);
  const seen = new Set<string>();
  for (const c of cases) {
    if (!c.id || !c.prompt || typeof c.expectActivated !== "boolean") {
      throw new Error(`Invalid case in ${target.casesPath}: ${JSON.stringify(c)}`);
    }
    if (seen.has(c.id)) throw new Error(`Duplicate case id "${c.id}" in ${target.casesPath}`);
    seen.add(c.id);
    if (c.fixture && !(await exists(path.join(target.fixturesDir, c.fixture)))) {
      throw new Error(`Case "${c.id}" references missing fixture "${c.fixture}"`);
    }
  }
  return { ...target, cases };
}

export async function computeDatasetHash(casesPath: string, fixturesDir?: string): Promise<string> {
  const paths = [casesPath];
  if (fixturesDir && (await exists(fixturesDir))) paths.push(fixturesDir);
  return hashPaths(paths, { rootDir: path.dirname(casesPath) });
}

export async function computeJudgeHash(
  target: EvalTarget,
  judgeModel = process.env.EVAL_JUDGE_MODEL ?? "sonnet",
): Promise<string> {
  return hashPaths([target.judgePath], {
    rootDir: target.targetDir,
    extra: [`judgeModel:${judgeModel}`, "judgePromptVersion:v5"],
  });
}
