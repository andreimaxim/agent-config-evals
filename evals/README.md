# Evals

Choose a [skill](skills/) or [agent](agents/), then a task. [Routing](routing/) tests which skill Claude selects across the whole plugin.

## Project tasks

```text
evals/skills/shaping/opening-a-whiteboard-session/
├── eval.toml    Dataset, runner, model, effort and repetitions
├── prompt.md    What to ask and where to stop
└── rubric.md    How to assess the response
```

Run the [whiteboard exercise](skills/shaping/opening-a-whiteboard-session/) manually in Amp. A fresh reader judges the opening.

## Fixture tasks

Run `bin/eval --help` to list Claude tasks. Each has `cases.jsonl`, optional `fixtures/` and a `judge.md` rubric. See the [Claude Code guide](../runners/claude-code/) for setup.
