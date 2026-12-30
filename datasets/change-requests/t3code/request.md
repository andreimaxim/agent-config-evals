[Bug]: Thread notifications ignore the sidebar environment filter on desktop and web

### Before submitting

- [x] I searched existing issues and did not find a duplicate.
- [x] I included enough detail to reproduce or investigate the problem.

### Area

apps/web (shared by desktop and web)

### Steps to reproduce

1. Connect two environments, A and B, with a different project on each. Enable thread notifications with sound, allow system notifications, and turn off “Only when a thread needs you”.
2. Leave the sidebar on **All projects**. In the environment filter added by #25069, uncheck B. Keep both environments connected.
3. Complete a normal, unsnoozed thread on B while the filtered window is in the background. You can start the turn from a second client.
4. Repeat with A as a control. Then show both environments and select only A’s project in the sidebar. Repeat the same two completions.

### Expected behavior

With only A visible, the client should alert for A and stay quiet for B, just as it does when filtering by project (#51150, fixed by #51172). B should stay connected and keep running.

### Actual behavior

With B excluded by the environment filter, completions from both A and B still trigger sounds and system notifications. With the window focused on another thread and in-app notifications enabled, both produce in-app alerts too. Selecting only A’s project correctly suppresses B’s alerts.

### Impact

Minor bug or occasional failure

A window filtered to one machine still interrupts you for work on another.

### Version or commit

`0.1.19-nightly.20261229.6978` on Linux. Also checked the [notification coordinator on main](https://github.com/pingdotgg/t3code/blob/01eea2b731f5e781e672e6b110377458b3044faa/apps/web/src/components/ThreadNotificationCoordinator.tsx#L625-L647). It reads `sidebarProjectScopeKeys` and does not apply `sidebarExcludedEnvironmentIds`.

### Verification

Reproduced in an isolated Node.js test of the installed client’s notification coordinator, completion gate and project scope resolver. The test used two simulated environments and recorded calls to stand-ins for sound, in-app alerts and system notifications. It did not use two live hosts.

| Sidebar selection | Sound | In-app alert when focused | System notification in background |
| --- | --- | --- | --- |
| All projects, both environments | A and B | A and B | A and B |
| All projects, only A visible | A and B | A and B | A and B |
| Only A’s project, both environments | A | A | A |

### Workaround

Select the individual projects you want to hear from when they are distinct across environments.

Reported with GPT-6.3 Astra in Codex.
