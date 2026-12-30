# Run a project eval in Amp

Start each run in the Amp project named by `projects/<name>/project.toml`. The orb supplies the code, tools and services. Keep the evaluator checkout separate.

1. In a separate thread, check `git rev-parse HEAD` against `prepared`. Run the project's `baseline.sh` in Bash from the checkout root. Check `git status --porcelain` before and after. Record failures separately.
2. Give a fresh thread the eval's `prompt.md` followed by `datasets/change-requests/<name>/request.md`. Hold the model, effort, tools and stopping point fixed when comparing skill revisions. Verify which revision the agent read and flag runs that saw the solution.
3. Save the opening and visuals before giving feedback. Ask a fresh reader to apply `rubric.md` without the configuration label. Check claims against the code and the example's `reference.md`. The historical PR is one possible solution.

Keep traces, thread links, revisions and settings in `results/amp/<experiment>/<example>/<run>/`. Summarize findings in the [study](../../studies/).
