# Agent configuration evals

Evaluations for comparing how coding assistants handle the same software engineering tasks with different skills, agents or models.

## Evals

An eval defines a task and the criteria for assessing the agent's work. The [task index](evals/README.md#task-index) covers planning, delegation, code, documentation and agent configuration.

### Setup

Local evals require Node.js 24 or later, Claude Code credentials and a checkout of [claude-plugins](https://github.com/andreimaxim/claude-plugins) alongside this repository. The [setup guide](runners/claude-code/README.md#run-plugin-suites) covers other checkout locations and historical plugin versions.

```sh
npm ci
bin/eval --help
```

### Example

The [naming eval](evals/skills/naming-things/choosing-names/) checks whether Claude recognizes that [`debouncedFetch`](evals/skills/naming-things/choosing-names/fixtures/debounced-fetch/client.ts) shares pending requests rather than delaying them. The commands below run the case twice without `naming-things` and twice with the skill available. Both use paid model calls.

```sh
bin/eval --skill naming-things --task choosing-names --case debounced-fetch --trials 2 --baseline
bin/eval --skill naming-things --task choosing-names --case debounced-fetch --trials 2
```

The report at `results/claude/skills/naming-things/comparison.md` shows whether Claude used the skill and how its answers scored. Each run summary links to the transcripts.

## Datasets

A [dataset](datasets/) groups examples that several evals can reuse. For example, the same feature request can serve as input for a design discussion, a technical plan or an implementation.

The [change requests dataset](datasets/change-requests/) contains bug reports and feature requests from nine open-source [projects](projects/). Each project provides the code and development environment for the eval.

In the [whiteboard exercise](evals/skills/shaping/opening-a-whiteboard-session/), the agent receives the task prompt and a [change request](datasets/change-requests/lazygit/request.md). The reviewer uses the [reference](datasets/change-requests/lazygit/reference.md) to check the response against the original change.

## Studies

A [study](studies/) groups experiments around one question. Each experiment tests one configuration across a dataset.

The [Shaping study](studies/shaping-whiteboard-visuals/) compared how two versions of the skill presented design options in Amp. Each version ran twice on the Fizzy request and twice on the Lazygit request.

| Shaping instruction | Fizzy | Lazygit |
| :--- | :--- | :--- |
| Allow a simpler format | 2 tables | 2 tables |
| Require an interactive prototype | 2 dropdown prototypes | 2 shortcut prototypes |

The study recorded which formats the agent produced. It didn't measure whether engineers made better design decisions.

`bin/study new <study-name>` creates a study README and an `experiments/` directory for configurations and observations. Raw runs stay in `results/`, which Git ignores.
