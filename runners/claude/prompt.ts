import { readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { runSession } from "./lib/claude.ts";
import * as Session from "./lib/session.ts";

const [file, prompt, ...extra] = process.argv.slice(2);
if (!file || !prompt?.trim() || extra.length) {
  console.error('Usage: npm run evals:prompt -- <system.md> "<user prompt>"');
  process.exit(1);
}

const systemPrompt = await readFile(file, "utf8");
if (!systemPrompt.trim()) throw new Error("Supply a non-empty system prompt to replace the Claude Code preset.");

// Claude includes the working directory in the model context. Keep it stable across trials.
const session = await runSession({ cwd: tmpdir(), prompt, systemPrompt, promptOnly: true });
if (Session.isSessionError(session)) {
  throw new Error(Session.sessionErrors(session).join("\n") || Session.finalText(session) || "Claude session failed");
}
console.log(Session.finalText(session));
