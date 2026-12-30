# An image link must survive editing and saving

Request: [Lexxy #1271](https://github.com/basecamp/lexxy/issues/1271)

[Lexxy PR #1272](https://github.com/basecamp/lexxy/pull/1272) stores `href` on the attachment. The editor imports and exports the attribute, while the host renders the anchor. Wrapping the image in an inline node would change the structure that galleries expect.

Check link, relink, unlink and toolbar state after a save and reload. Include a gallery image, a PDF and an ordinary text link to expose unintended changes to other selection types.
