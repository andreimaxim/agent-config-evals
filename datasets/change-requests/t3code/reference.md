# Hidden environments stay connected

Request: [T3 Code #68918](https://github.com/pingdotgg/t3code/issues/68918)

[T3 Code PR #68989](https://github.com/pingdotgg/t3code/pull/68989) applies the sidebar's environment and project filters together when deciding which threads can notify the user. Hiding an environment affects alerts in that window. Its threads keep running.

Hide B while an alert from B is open. Check the alert and badge, then finish a thread on each machine. Only A should notify. Showing B again should not replay the missed alert. Compare that sequence with selecting only A's project.
