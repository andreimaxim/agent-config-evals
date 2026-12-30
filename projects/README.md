# Projects

A project provides the codebase and development environment for an [eval](../evals/). Each Dockerfile checks out the revision before the original change, installs dependencies and runs selected tests with networking disabled.

## Change requests

The [dataset](../datasets/change-requests/) pairs each project with a bug report or feature request.

| Project | Change request |
| :--- | :--- |
| [DuckDB](duckdb/) | [Incorrect results when filtering queries with multiple window functions](../datasets/change-requests/duckdb/request.md) |
| [Fizzy](fizzy/) | [Selected users first in filter dropdowns](../datasets/change-requests/fizzy/request.md) |
| [Gitea](gitea/) | [Pinned workflows in the Actions sidebar](../datasets/change-requests/gitea/request.md) |
| [Kamal](kamal/) | [Missing environment variables in accessory files on some hosts](../datasets/change-requests/kamal/request.md) |
| [Lazygit](lazygit/) | [A single shortcut to open and close the help menu](../datasets/change-requests/lazygit/request.md) |
| [Lexxy](lexxy/) | [Links on image attachments](../datasets/change-requests/lexxy/request.md) |
| [Memos](memos/) | [Archived memos still allow edits from the card body](../datasets/change-requests/memos/request.md) |
| [Ruby](ruby/) | [Inconsistent keyword values when forwarding arguments twice](../datasets/change-requests/ruby/request.md) |
| [T3 Code](t3code/) | [Thread notifications from environments hidden in the sidebar](../datasets/change-requests/t3code/request.md) |
| [Zed](zed/) | [Dev containers start after `initializeCommand` fails](../datasets/change-requests/zed/request.md) |

## Setup

The images target Linux x86-64 and require Docker with BuildKit. From the repository root, these commands build [Kamal](kamal/Dockerfile) and open a shell in a fresh, writable checkout at `/workspace`:

```sh
docker build --platform linux/amd64 -t eval-kamal projects/kamal
docker run --platform linux/amd64 --rm -it eval-kamal
```

Each container runs as a non-root user. The agent, credentials and change request stay out of the image.

## Published images

The manual [Publish project images](../.github/workflows/build-images.yml) workflow runs on `main`. It publishes each successful build to GHCR under `ghcr.io/andreimaxim/agent-config-evals/<project>` and tags it with this repository's commit SHA. For repeat runs, record the image digest from the job summary with the experiment. Rebuilding the same commit can produce a different image.
