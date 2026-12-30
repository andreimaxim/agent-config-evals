# Runners

- Use [Claude Code](claude-code/) through the Agent SDK to run and grade local fixture cases.
- Use [Amp](amp/) to run a project eval manually in a fresh thread.

For automated project evals, the plan is to run the Claude Agent SDK inside an Amp orb. The orb supplies the workspace. The eval selects the runner.
