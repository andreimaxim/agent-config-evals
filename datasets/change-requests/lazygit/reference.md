# A shortcut can also be filter text

Request: [Lazygit #6229](https://github.com/jesseduffield/lazygit/issues/6229)

[Lazygit PR #6305](https://github.com/jesseduffield/lazygit/pull/6305) closes the menu on its configured shortcut while the filter is empty. Once filtering starts, the same key inserts text.

Compare `? ?` with `? @ ?`. Then bind the menu to `t` and try typing `toggle` from an empty filter. Ask which behavior the user would give up. The issue does not settle how to handle a remapped printable key.
