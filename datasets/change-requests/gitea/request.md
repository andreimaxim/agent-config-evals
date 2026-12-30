Pin workflows in the Actions workflow list

### What problem would this solve?

Repositories with many Actions workflows (builds, nightly checks, security scans, release automation, etc.) end up with a long workflow list in the Actions sidebar. The few workflows people run or check every day (e.g. "PR checks", "Build debug APKs") get lost among the rarely used ones, and the order cannot be controlled except by renaming workflow files, which breaks run history filters and existing `?workflow=<file>.yml` links.

GitHub solves this with pinned workflows: a repository maintainer can pin up to a few workflows and they are shown at the top of the workflow list.

### What do you propose?

Allow pinning workflows in the repository Actions page:

- A "Pin workflow" / "Unpin workflow" item in the workflow's "..." menu (next to "Disable workflow"), available to users with write/admin access.
- Pinned workflows are shown in a separate group at the top of the sidebar list, above "All Workflows" or right below it, in pin order.
- Pins are stored per repository and visible to everyone who can see the Actions page.
- Optionally, a small limit on the number of pins to keep the group short.

This would match GitHub Actions, where workflows can be pinned to the top of the workflow list, and make migration from GitHub smoother for teams used to it.
