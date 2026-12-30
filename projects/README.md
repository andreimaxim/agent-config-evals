# Projects

A project provides the codebase and development environment for an [eval](../evals/). Amp hosts the source code. Each directory here identifies the revision used for every run and contains the checks for that environment.

## Change requests

The [dataset](../datasets/change-requests/) pairs each project with a bug report or feature request.

| Project | Change request |
| :--- | :--- |
| [DuckDB](duckdb/) | [Incorrect results when filtering queries with multiple window functions](../datasets/change-requests/duckdb/request.md) |
| [Fizzy](fizzy/) | [Selected users first in filter dropdowns](../datasets/change-requests/fizzy/request.md) |
| [Gumroad](gumroad/) | [Broken downloads of sales exports, affiliate exports and tax forms](../datasets/change-requests/gumroad/request.md) |
| [Kamal](kamal/) | [Missing environment variables in accessory files on some hosts](../datasets/change-requests/kamal/request.md) |
| [Lazygit](lazygit/) | [A single shortcut to open and close the help menu](../datasets/change-requests/lazygit/request.md) |
| [Lexxy](lexxy/) | [Links on image attachments](../datasets/change-requests/lexxy/request.md) |
| [Rails](rails/) | [Incorrect records when eager loading a `has_one` association with an offset](../datasets/change-requests/rails/request.md) |
| [Ruby](ruby/) | [Inconsistent keyword values when forwarding arguments twice](../datasets/change-requests/ruby/request.md) |
| [Zed](zed/) | [Dev containers start after `initializeCommand` fails](../datasets/change-requests/zed/request.md) |

## Setup

Each [project.toml](lazygit/project.toml) records two revisions. `upstream` identifies the code before the original pull request. `prepared` adds one commit that sets up the Amp orb.

Before an [evaluation run](../runners/amp/), the evaluator runs [baseline.sh](lazygit/baseline.sh) in a separate orb at `prepared`. The script runs a subset of the project's tests to identify failures that predate the agent's changes.
