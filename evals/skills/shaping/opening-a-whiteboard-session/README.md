# Can a fresh reader make a design decision?

The [configuration](eval.toml) specifies the Claude Code session settings. `bin/eval` currently runs fixture tasks only.

1. Start a fresh Claude Code session in the [prepared project checkout](../../../../projects/README.md#setup) with Shaping available. Append the matching [change request](../../../../datasets/change-requests/) to the [prompt](prompt.md). Keep the reference and the original pull request out of the session.
2. Save the opening and any visuals before the user replies. Record the skill revision, model and effort with the transcript.
3. Give a fresh reader the opening and visuals without the configuration label. Use the [rubric](rubric.md) to assess their answers against the code and the reviewer reference.
