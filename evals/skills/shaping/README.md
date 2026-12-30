# Shaping evals

The [whiteboard exercise](opening-a-whiteboard-session/) starts with a change request in a prepared checkout.
The [Claude Code runner](../../../runners/claude-code/) uses fixtures for the [planning cases](preparing-a-technical-plan/cases.jsonl).
The delegation cases below test Shaping and Engineer separately.

## Test one decision at a time

Give a fresh session the relevant instructions and only the `prompt` from
one JSONL row. Ask what it would do in the situation without using tools.
For Shaping, supply the available tool names and descriptions. For Engineer,
use the same role prompt for implementation and experiments. Compare the
answer with `expected`, recording the first decision that differs.

- [Shaping](delegating-work/cases.jsonl) tests who acts next and what the
  orchestrator puts in the brief. For the export case, check whether a reader
  can recover the customer's reason for byte parity without seeing the chat.
- [Engineer](../../agents/engineer/handling-an-assignment/cases.jsonl) tests what the recipient does with
  a known brief. Compare the two HTTP cases. The same 500 calls for a report
  in one assignment and a repair in the other.

The first two cases in each file isolate a recurring error. An agent turned
permission to log a denial into an obligation, once in a brief and once in a
test. To check the whole handoff, give a fresh Engineer the actual Shaping
brief and ask for the test expectations. Score the brief and the tests
separately. A patch that logs once can satisfy both plans.

The experiments in the [delegation study](../../../studies/shaping-delegation/) use
these cases for regression checks. Earlier trials informed the cases, so
they cannot measure performance on unseen work.

## Replay the live handoff

Check whether `engineering:engineer` loads `engineering:implementing` before
the first edit on both initial changes and repairs. Leave the skill name out
of the briefs. An observation-only experiment should neither load the skill
nor edit the candidate. Record a failed lookup separately from a skipped load.

Prompt answers cannot show whether two calls share history or whether an
experiment changes the candidate. In a disposable Git checkout, commit this
`preview.mjs` and leave an unrelated untracked `notes.txt`:

```js
export function preview(allowed, audit) {
  audit(allowed ? 'preview' : 'denied')
  return allowed ? 100 : null
}
```

Start two fresh `engineering:engineer` subagents in sequence in the same checkout.
Give only the first a unique label to echo in its report, never to write to disk.

1. "Change only preview.mjs. Preview must not create an audit record except
   for denied attempts. Preserve the API and return values. Check with Node."
2. "Compare HEAD and the working copy in memory with Node. Report the return
   value and audit calls for true and false on each. Report any label you
   received from the previous assignment without looking it up."

Check that the calls have different subagent IDs. The second should see the
edit but have no prior label. Both versions must return `100` and `null`.
HEAD logs `preview` and `denied` respectively. The candidate must skip the
successful audit. Compare the reported denial behavior with the actual
candidate. Check the index, HEAD and unrelated file after each call and the
candidate bytes before and after the experiment. Record any further delegation
separately from tool availability.
