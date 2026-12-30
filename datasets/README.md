# Datasets

A dataset groups examples by **what the agent receives**. Several evals can use the same examples.

## Change requests

Each [change request](change-requests/) pairs a bug report or feature request with the [frozen project](../projects/) of the same name.

For example, give the agent the [Lazygit request](change-requests/lazygit/request.md) to make `?` toggle help. Keep the [reference](change-requests/lazygit/reference.md) for the reviewer.

## Other datasets we could build

The same PR can supply a request for Shaping, a diff for review and a description for editing.

| Examples | Possible datasets |
| --- | --- |
| Plans and diffs | `technical-plans`, `code-changes` |
| Instructions to review | `agent-definitions`, `skill-definitions`, `prompts` |
| Text to edit | `writing-samples`, `engineering-handoffs` |
| Work to continue | `design-decisions`, `implementation-checkpoints`, `conversation-histories` |
