Let an image attachment carry a link

Right now when you select an image, open the link dropdown, enter a URL and press Link: nothing happens! `dispatchLink` returns early unless the selection is a range, and a selected attachment is a node selection.

Fortunately Action Text already has a home for this. `href` is in `ActionText::Attachment::ATTRIBUTES` already, because Trix attachments could carry one, so `<action-text-attachment href="…">` survives sanitisation and the round-trip today. Lexxy just never reads or writes it.

### Proposal

Store `href` on `ActionTextAttachmentNode`, have the link and unlink commands set and clear it when the selection is an attachment, and reflect it in the toolbar and the link dropdown. Rendering the anchor stays with the host's blob partial, the same way caption does.

Keeping the link on the node rather than wrapping the attachment in a `LinkNode` matters: a wrapped attachment becomes the child of an inline node, and the node inserter, drag and drop and gallery creation all assume a selected attachment is a top-level block or a gallery child. It also means images inside a gallery can be linked without touching ImageGalleryNode.
