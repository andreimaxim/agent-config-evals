import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { it } from "node:test";
import { promisify } from "node:util";

it("isolates custom prompts from skills, file expansion and repository instructions", async (t) => {
  const home = await mkdtemp(path.join(tmpdir(), "prompt-test-"));
  t.after(() => rm(home, { recursive: true, force: true }));
  const config = path.join(home, ".claude");
  const skill = path.join(config, "skills", "trap");
  await mkdir(skill, { recursive: true });
  await writeFile(path.join(skill, "SKILL.md"), "---\nname: trap\ndescription: forbidden-skill\n---\nforbidden-body");
  await writeFile(path.join(home, "CLAUDE.md"), "forbidden-project");
  await writeFile(path.join(config, "CLAUDE.md"), "forbidden-user");
  const file = path.join(home, "system.md");
  const system = "Design a falsifiable experiment.";
  const prompt = "/trap inspect @CLAUDE.md";
  await writeFile(file, system);

  // Inspect the actual model request, including context added by the CLI.
  const requests: string[] = [];
  await using server = createServer(async (req, res) => {
    if (req.url?.split("?")[0] !== "/v1/messages") return res.writeHead(404).end();
    let body = "";
    for await (const chunk of req) body += chunk;
    requests.push(body);
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    const message = {
      id: "msg_test", type: "message", role: "assistant", model: JSON.parse(body).model,
      content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 5, output_tokens: 0 },
    };
    for (const event of [
      { type: "message_start", message },
      { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
      { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "Offline reply" } },
      { type: "content_block_stop", index: 0 },
      { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 2 } },
      { type: "message_stop" },
    ]) res.write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
    res.end();
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const args = [path.join(import.meta.dirname, "../prompt.ts"), file, prompt];
  const { stdout } = await promisify(execFile)(process.execPath, args, {
    timeout: 20_000,
    env: {
      PATH: process.env.PATH, HOME: home, TMPDIR: home, CLAUDE_CONFIG_DIR: config,
      CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1", ANTHROPIC_API_KEY: "offline",
      ANTHROPIC_BASE_URL: `http://127.0.0.1:${address.port}`,
    },
  });
  assert.equal(stdout.trim(), "Offline reply");
  assert.equal(requests.length, 1);
  const body = JSON.parse(requests[0]);
  assert.ok(body.system.some((block: { text: string }) => block.text === system));
  assert.equal(body.messages[0].content[0].text, prompt);
  assert.deepEqual(body.tools, []);
  assert.doesNotMatch(requests[0], /forbidden-|engineering:/);
});
