# Workflow pins are shared across a repository

Request: [Gitea #40895](https://github.com/go-gitea/gitea/issues/40895)

[Gitea PR #41101](https://github.com/go-gitea/gitea/pull/41101) lets people with Actions write access pin workflows for everyone who can see the Actions page. The issue proposes pin order and an optional limit. The PR keeps the existing list order and sets no limit.

Pin two workflows in reverse list order. A read-only user should see the same order as the maintainer but cannot change the pins.

As the maintainer, pin one of two `ci.yaml` workflows from different source repositories. Only that workflow should move. Disabling it hides the pin until the workflow is enabled again.
