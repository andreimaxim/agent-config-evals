# Evals

An eval tests how a skill or agent handles a task. Each case pairs an assignment with the expected behavior. [Routing](routing/) tests which skill the agent selects, including when no skill applies.

## Task index

### Planning and delegation

- `shaping`: [Opening a whiteboard session](skills/shaping/opening-a-whiteboard-session/), [preparing a technical plan](skills/shaping/preparing-a-technical-plan/) and [delegating work](skills/shaping/delegating-work/).
- `engineer`: [Handling an assignment](agents/engineer/handling-an-assignment/) within the scope of the brief.

### Code and documentation

- `explaining-code`: [Explaining behavior and changes](skills/explaining-code/explaining-code-changes/) from the code and its history.
- `naming-things`: [Choosing names](skills/naming-things/choosing-names/) that describe the underlying behavior.
- `plain-writing`: [Writing for a specific audience](skills/plain-writing/writing-for-readers/) while preserving facts and qualifications.

### Agent configuration

- `building-agents`: [Defining agent roles](skills/building-agents/designing-agents/), inputs and tool access.
- `building-skills`: [Defining skill scope](skills/building-skills/designing-skills/) and when a skill should activate.
- `writing-prompts`: [Writing and revising instructions](skills/writing-prompts/writing-instructions/) for agents.

### Historical tasks

An [earlier plugin revision](../runners/claude-code/README.md#run-plugin-suites) includes four retired skills and agents:

- `workflow`: [Implementing an approved plan](skills/workflow/implementing-a-plan/).
- `implementer`: [Implementing a change](agents/implementer/implementing-a-change/) within the agreed scope.
- `proving-changes`: [Verifying a change](skills/proving-changes/verifying-a-change/) against the original behavior.
- `reviewer`: [Reviewing a change](agents/reviewer/reviewing-a-change/) for defects that should block a merge.

## Setup

- [Local evals](../README.md#setup) run cases against sample files and grade the responses automatically. The [naming example](../README.md#example) compares runs with and without a skill.
- [Project tasks](../runners/amp/) use a fresh thread for each change request. The agent receives the task prompt and the request. A reviewer assesses the response against the task's rubric.
- [Delegation cases](skills/shaping/README.md#test-one-decision-at-a-time) run without tools. The evaluator gives a fresh session one case's `prompt` and compares the answer with `expected`.
