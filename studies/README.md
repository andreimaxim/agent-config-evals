# Studies

A **study** groups experiments around one question. Each **experiment** tests one configuration across a dataset. Each **run** uses one example once.

```text
Study: How can Shaping show design trade-offs?
├── Allow a simpler format  →  2 Fizzy + 2 Lazygit  →  4/4 used tables only
└── Require a prototype     →  2 Fizzy + 2 Lazygit  →  4/4 built prototypes
```

The [whiteboard study](shaping-whiteboard-visuals/) measured what agents produced across two experiments and eight runs. Whether readers made better decisions remains open.

## Start a study

Run `bin/study new explaining-concurrency`. Write the question in the new README, choose an [eval](../evals/) and vary one thing at a time. Save each configuration and its observations under `experiments/`. Keep raw traces in `results/`.

Other studies: [Skill interactions](skill-interactions/) and [Shaping's handoff to Engineer](shaping-delegation/) (proposed).
