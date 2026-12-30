# Agent configuration evals

Test how skills and agents help engineers work in unfamiliar codebases. Can you make a design decision from [Shaping's opening message](evals/skills/shaping/opening-a-whiteboard-session/) alone?

[Evals](evals/) define the task, [datasets](datasets/) supply examples and [projects](projects/) provide the code. [Runners](runners/) execute the evals. Keep raw output in `results/` and findings in [studies](studies/).

## Try one case with and without a skill

Can Claude spot why [`debouncedFetch`](evals/skills/naming-things/choosing-names/fixtures/debounced-fetch/client.ts) is misleading? Use Node 24+, sign in to Claude Code and [set up the plugin](runners/claude-code/README.md#run-plugin-suites). These commands use paid model calls.

```sh
npm ci
bin/eval --skill naming-things --task choosing-names --case debounced-fetch --trials 2 --baseline
bin/eval --skill naming-things --task choosing-names --case debounced-fetch --trials 2
```

Read `results/claude/skills/naming-things/comparison.md` to compare the two trials per configuration.

To try the whiteboard eval on a frozen project, [start a fresh Amp thread](runners/amp/README.md).
