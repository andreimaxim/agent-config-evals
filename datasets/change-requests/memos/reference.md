# Archiving a memo must also stop edits already open

Request: [Memos #6839](https://github.com/usememos/memos/issues/6839)

[Memos PR #6841](https://github.com/usememos/memos/pull/6841) makes an archived memo's body read-only in the web app, even for its creator or an instance admin. It blocks task toggles, inline editing and drawing edits. The viewer also checks the memo's current state when someone saves a drawing, because the memo may have been archived since they opened it. The API still accepts updates to archived memos.

Start editing a drawing, archive the memo from another tab, then save in the first. The save should fail before uploading a file or updating the memo. On an archived memo, try a task checkbox, a double-click on the body, Edit on a drawing and Markup in the image preview. None should change the memo, while Restore and Delete stay available. Restore the memo and check that editing works again.
