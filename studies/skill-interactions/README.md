# The same request changed owners

An approved implementation used to start with Workflow, which invoked Shaping. Shaping now owns the whole change. [Routing case 38](../../evals/routing/cases.jsonl#L38) still **requires Workflow and forbids Shaping**. Use the old suite to replay the old contract. A score against those labels would misrepresent the current plugin.

## Five commits formed four batches in the eval repository

Times are Git committer timestamps in UTC, December 2026. A batch groups related commits no more than 30 minutes apart. Gaps measure time between commits in the named repository. They say nothing about local edits, other repositories or model runs.

| Eval commit | Since previous | Effect on evidence |
| --- | --- | --- |
| [Dec 26 16:26:40](https://github.com/andreimaxim/agent-config-evals/commit/a2384c879f495a8bea7de853ff7184ace1c92676) | Start | Initialized the repository. |
| [Dec 27 00:53:14](https://github.com/andreimaxim/agent-config-evals/commit/e8c37151cbba7c202916d07077694c6a91bb6227) | 8h 26m 34s | Imported cases, judges and fixtures. The archived trials stayed in Agent Kit history. |
| [Dec 27 01:09:40](https://github.com/andreimaxim/agent-config-evals/commit/024ac8c1304fab3622923616dc3a49d3810e631b) | 16m 26s | Same batch. Changed the namespace in 37 routing rows at the same second as the [plugin rename](https://github.com/andreimaxim/claude-plugins/commit/c24a2f5db5db36ddbed565824da604145f37f159). No new responses or scores. |
| [Dec 28 18:48:19](https://github.com/andreimaxim/agent-config-evals/commit/7f8eb41c9e6059e443e6f0f8e829df8eb89a1943) | 41h 38m 39s | Restored the historical Claude runner and added 20 Amp decision and delegation cases. By then Claude had retired several targets 4h 37m 27s earlier. |
| [Dec 29 23:17:42](https://github.com/andreimaxim/agent-config-evals/commit/06cdafd408c459850a2160e19df000aadcfae7f0) | 28h 29m 23s | Listed nine projects, 2m 56s after the Shaping update. No trial output. |

None of the five commits tracked study notes or generated runs. The new layout preserves all 11 Claude dataset and judge hashes. Changing the output path affects discovery of [older local runs](../../runners/claude-code/README.md#keep-raw-runs-local), not how the runner grades them.

## The archive changed after the trials

Agent Kit [saved the evidence](https://github.com/andreimaxim/claude-plugins/commit/b6072c4c54feffecf6063188a276184238b587ea) on Dec 18 at 16:08:32. At 16:11:03, just 2m 31s later, [a dependency update](https://github.com/andreimaxim/claude-plugins/commit/575b5670b0c4226844bd61997fa843d3b8e057ca) changed the archived Axios fixture. It merged at 17:59:46. Use the evidence commit to recover the original inputs.

Agent Kit [moved the archive](https://github.com/andreimaxim/claude-plugins/commit/6ad42a485b17ce64ac8c212bb73c93513b20430f) on Dec 21 at 08:44:39. Its first-parent history then has a gap from Dec 21 at 13:30:30 to Dec 26 at 16:10:36. On Dec 27 at 00:53:27 it [removed the archive](https://github.com/andreimaxim/claude-plugins/commit/f90f85ad79fe81d3aeb1d6ba17cd989d24bfaad0), 13 seconds after the eval import. Record each experiment's findings and links to exact inputs in its [study](../README.md) so dependency updates cannot rewrite the historical sample. Keep generated workspaces and raw traces in `results/`.

## The December 18 trials measured different things

The [archived routing trials](https://github.com/andreimaxim/claude-plugins/tree/b6072c4c54feffecf6063188a276184238b587ea/evals/routing/results/2026-12-18-workflow) used Opus 5.5. The general v3/v4 trial ran from 11:01:44 to 11:12:40. The incident-only v3 trial ran from 11:17:19 to 11:25:23. Compare v5 with its paired v3 control at 15:44:00 to 15:47:15, rather than pooling these different workloads and trial counts.

Only the Workflow description changed in that paired comparison. It explicitly included requests to fix bugs even when the cause seemed obvious. Pairing `incidents/v3-v5-k2.jsonl` by `caseId` and `trial` gives these first actions on 40 change requests:

| v3 first action | v5 Workflow | v5 direct edit attempt |
| --- | ---: | ---: |
| Workflow | 23 | 2 |
| Direct edit attempt | 11 | 3 |
| Neither | 1 | 0 |

Workflow calls rose from 25 to 35. Most gains came from fewer direct edits. No competing skill took those routes. The trial stopped at the first routing decision, so it cannot establish whether Shaping ran next or whether the fix worked. The prompts informed the rewrite. Neither version invoked Workflow on diagnosis alone, but five of those 40 trials hit the turn limit.

The [nine Shaping runs](https://github.com/andreimaxim/claude-plugins/tree/b6072c4c54feffecf6063188a276184238b587ea/evals/plan-and-build/skills/shaping/results) started between 13:55:55 and 14:19:54. Of 26 samples with Shaping forced, 10 called `plan-and-build:reviewer` at least once, all on case 09. None of eight baseline samples did. Two baseline samples wrote `plan.md` and failed verification. The 34 samples span two datasets, have no judge grades and include six trials with possible exposure to the parent checkout. They show delegation, but cannot isolate the reviewer's effect on plan quality.

## Short batches changed multiple dependencies

| UTC | What changed | Consequence for comparison |
| --- | --- | --- |
| Dec 20 13:38:43 to 13:38:44 | [Four commits](https://github.com/andreimaxim/claude-plugins/compare/cf4cd9cb31315486cd818d969e1d757bfa8ee15c...622f6d003ca95a673c77260beaaef87955a7f9f9) changed plugin loading, instruction writing, reader-facing skills and the specialist roles. On [Dec 21 at 00:03:20](https://github.com/andreimaxim/claude-plugins/commit/14b5ef6151459d761a8c0e442d20088569763fd1) Writer lost its Plain Writing preload. | Pin the staged variants from December 18. Later Writer and reviewer behavior cannot explain earlier samples. |
| Dec 27 14:25:08 and 16:17:06 | Amp added Engineer (`61f361e`), then bundled `engineer:implementing` for edits and repairs (`8a3d044`). | An observation and a repair can use the same agent with different instructions. [Test the two assignments separately](../../evals/skills/shaping/README.md#replay-the-live-handoff). |
| Dec 27 21:28:43 to 21:38:35 | Amp tried minimal Shaping guidance (`0e1f895`), removed EventStorming at 21:35:24 (`0125f8a`) and restored it 3m 11s later (`e82bc25`). | The first and last Shaping trees match. A net diff loses the control. The commits alone don't establish its outcome. |
| Dec 28 13:59:57 to 14:10:52 | [Shaping absorbed Workflow](https://github.com/andreimaxim/claude-plugins/commit/64f049e71d25cd443288ebfb34c81a46facb08cd). At [14:02:03](https://github.com/andreimaxim/claude-plugins/commit/b2c1f0c382137fe6d8b5102fc8cbf5abea1027c3) the implementer and writing guidance changed. [Engineer replaced specialists](https://github.com/andreimaxim/claude-plugins/commit/d8c183802123b09452d458de0a6cece5c1accee2) for edits and experiments. General-purpose agents took reviews. | The 10m 55s batch changed both routing and execution. A comparison across it measures the whole configuration. |
| Dec 29 08:16:39 to 08:19:46 | Claude revised [design and verification](https://github.com/andreimaxim/claude-plugins/commit/dda0f5eecad35c4579241d39ea7ac10bc1636023), then [brief visuals](https://github.com/andreimaxim/claude-plugins/commit/4456dd478108e08aa65c72956ab87dcf03acbf94). The orchestrator now writes the brief. | The next Claude commit came 14h 55m later. The [Amp prototype trials](../shaping-whiteboard-visuals/README.md) ran in that interval, before both platforms published at 23:14:46. They measured the opening, not the final brief. |

## File discovery can pass after routing changes

Offline replay used the same runner and the same 41 routing rows. The hashes below identify the full staged plugin. No new model calls ran.

| Claude snapshot | Build hash | Offline checks | Interpretation |
| --- | --- | --- | --- |
| [Dec 27 07:13:56](https://github.com/andreimaxim/claude-plugins/commit/c49c5baa9d8981f0aec856e4b5ee73cb069fd35d) | `c5f3ca720e24` | 30/30 | Workflow handled implementation and invoked Shaping. Use this snapshot for the old first-call labels. |
| [Dec 28 13:59:57](https://github.com/andreimaxim/claude-plugins/commit/64f049e71d25cd443288ebfb34c81a46facb08cd) | `7390439680ea` | 30/30 | Workflow still exists but `disable-model-invocation: true` makes it an explicit alias. Five rows still expect automatic Workflow selection. |
| [Dec 29 23:14:46](https://github.com/andreimaxim/claude-plugins/commit/87ee5ead6ee6e00cab74b573efd6bca022a53c73) | `1b1211183d3f` | 29/30 | Missing targets: `skills/workflow`, `skills/proving-changes`, `agents/implementer` and `agents/reviewer`. The same check failed before the move. |

The [routing preflight](../../runners/claude-code/lib/routing.ts) validates expected and forbidden names. Nine rows expect a retired skill (five Workflow, three Proving Changes and one Reviewing Changes). Cases 32 and 37 only forbid a retired name. The full run stops before sampling. **Eleven invalid rows do not mean eleven failed trials.**

Score first choice separately from later collaboration. For example, case 28 expects Explaining Code rather than Plain Writing to start a PR description. Explaining Code itself then requests Plain Writing. The [first-call stop](../../runners/claude-code/lib/claude.ts) cannot measure that second step.

The [baseline matcher](../../runners/claude-code/lib/metrics.ts) checks the target, dataset, judged cases, model, preset, permissions, budget and judge. It cannot tell whether sibling skills stayed fixed. The baseline omits the target, so its full build hash should differ. Record the source revision and compare the remaining plugin files before attributing a delta to one skill.
