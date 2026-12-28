import { existsSync } from "node:fs";
import { cp, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { EVALS_DIR, exists, hashPaths, listFiles } from "./fs.ts";
import type { EvalTarget } from "./targets.ts";

const pluginName = "engineering";
const manifest = ".claude-plugin/plugin.json";
type Target = Pick<EvalTarget, "kind" | "name">;

export function runtimeName(name: string): string {
  return `${pluginName}:${name}`;
}

export function pluginDir(): string {
  if (process.env.EVAL_PLUGIN_DIR) return path.resolve(process.env.EVAL_PLUGIN_DIR);
  const sibling = path.resolve(EVALS_DIR, "../claude-plugins/plugins/engineering");
  const orb = path.resolve(EVALS_DIR, "../repos/agent-kit/plugins/engineering");
  return [sibling, orb].find(existsSync) ?? sibling;
}

export function targetPaths(dir: string, { kind, name }: Target) {
  const snapshotSource = path.join(dir, kind, kind === "skills" ? name : `${name}.md`);
  const sourcePath = kind === "skills" ? path.join(snapshotSource, "SKILL.md") : snapshotSource;
  return { snapshotSource, sourcePath };
}

export async function requireTarget(dir: string, target: Target) {
  const paths = targetPaths(dir, target);
  if (!(await exists(paths.sourcePath))) {
    throw new Error(`Missing ${path.relative(dir, paths.sourcePath)} in the engineering plugin. Check EVAL_PLUGIN_DIR.`);
  }
  return paths;
}

// One isolated copy per run, shared by all trials and retries.
export async function stageKit(exclude?: Target) {
  const source = pluginDir();
  const manifestPath = path.join(source, manifest);
  if (!(await exists(manifestPath))) {
    throw new Error(`Missing ${manifestPath}. Set EVAL_PLUGIN_DIR to the engineering plugin root.`);
  }
  const root = await mkdtemp(path.join(tmpdir(), "engineering-stage-"));
  const dir = path.join(root, pluginName);
  const cleanup = () => rm(root, { recursive: true, force: true });
  try {
    await cp(manifestPath, path.join(dir, manifest), { dereference: true });
    const plugin = JSON.parse(await readFile(path.join(dir, manifest), "utf8"));
    if (plugin?.name !== pluginName) {
      throw new Error(`Expected plugin name "${pluginName}" in ${manifestPath}. Check EVAL_PLUGIN_DIR.`);
    }
    const omit = exclude && (await requireTarget(source, exclude)).snapshotSource;
    for (const kind of ["skills", "agents"]) {
      const from = path.join(source, kind);
      if (!(await exists(from))) continue;
      await cp(from, path.join(dir, kind), {
        recursive: true,
        dereference: true,
        filter: (file) => file !== omit && ![".git", "node_modules"].includes(path.basename(file)),
      });
    }
    const buildHash = await hashPaths([dir], { rootDir: dir });
    const files = await listFiles(dir);
    const skillNames = files.flatMap((file) => file.match(/^skills\/([^/]+)\/SKILL\.md$/)?.[1] ?? []);
    return { dir, buildHash, skillNames, [Symbol.asyncDispose]: cleanup };
  } catch (error) {
    await cleanup();
    if (error instanceof SyntaxError) throw new Error(`Invalid JSON in ${manifestPath}`, { cause: error });
    throw error;
  }
}
