# How can Shaping show design trade-offs at the whiteboard?

Allowing a simpler format produced four tables. Requiring a prototype produced four interactive comparisons. Neither experiment measured whether readers made better decisions.

| Experiment | Fizzy | Lazygit |
| --- | --- | --- |
| [Allow a simpler format](experiments/01-baseline/observations.md) | 2 tables | 2 tables |
| [Require a prototype](experiments/02-explicit-prototypes/observations.md) | 2 dropdown prototypes | 2 shortcut prototypes |

All eight runs used GPT-6.3 Astra in Amp. Both experiments used the [Fizzy](../../datasets/change-requests/fizzy/request.md) and [Lazygit](../../datasets/change-requests/lazygit/request.md) issues in pre-fix checkouts before the dedicated Amp projects existed. Only the prototype paragraph changed within each project. The spike wording differed between projects. The summaries didn't record effort.

Amp personal skills `db79fb9` and the [Claude plugin](https://github.com/andreimaxim/claude-plugins/commit/87ee5ead6ee6e00cab74b573efd6bca022a53c73) adopted the explicit wording at 23:14:46 UTC. The Fizzy candidate's Shaping file matches the published Amp version. The comparison doesn't establish Claude behavior or the independent effect of either supporting skill.

Use the [whiteboard eval](../../evals/skills/shaping/opening-a-whiteboard-session/) to check whether a reader can predict what happens when they deselect a user or type a remapped key. A table that supports the decision can outperform an interactive comparison that omits it.
