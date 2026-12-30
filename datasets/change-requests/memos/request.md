Archived memos can still be edited in place from the card body

## Describe the bug

Archived memos are still editable in place from their card body for their creator or an instance admin.

The archive UI treats archived memos as read-only elsewhere:

- The memo action menu offers only Restore and Delete, not Edit.
- The detail sidebar shows no Edit action for an archived memo.
- Comments cannot be created or edited on an archived memo.

However, the card body still enables write interactions for the memo's creator or an instance admin:

- Clicking a task checkbox sends `UpdateMemo` and changes the archived memo.
- Double-clicking the body with "double-click to edit" enabled opens the inline editor, and saving updates the archived memo.
- Drawing edit controls remain available.

Expected: an archived memo's body is read-only until the memo is restored, consistent with the other archive actions.

## Steps to reproduce

1. Sign in as the creator of a memo containing a task item, e.g. `- [ ] Task`.
2. Archive the memo.
3. Open the Archived page and find the memo.
4. Click the task checkbox in the card body, or double-click the body to edit it.
5. The checkbox changes / the inline editor opens and saving updates the memo.

Instead, the card body should ignore task toggles, inline editing, and drawing edits while the memo is archived.

## Memos version

`main@3f0390d` (26.12.19-dev.3f0390d)

## Additional context

- Local development build, Linux amd64, SQLite.
- `web/src/hooks/useCanManageMemo.ts` returns true for the creator/instance admin regardless of `memo.state`, only applying the `State.NORMAL` check to the Space-admin branch.
- `web/src/components/MemoView/MemoView.tsx` uses that hook for `readonly`, so archived memos get `readonly = false` for the body; `MemoBody` then enables double-click editing, drawing edits, and passes the body to `MemoEditorView`, whose own `useCanManageMemo` check keeps task checkboxes interactive.
- The backend accepts updates to archived memos (`store.ValidateMemoWriteSnapshot` allows both `NORMAL` and `ARCHIVED` for memo writes), so the edit succeeds.
- No existing tests cover archived body interactions; existing tests only assert the archived action menu and detail sidebar hide write actions.
