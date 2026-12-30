#!/usr/bin/env bash
set -euo pipefail

GOTOOLCHAIN=local GOPROXY=off go test -mod=vendor -count=1 -short -v ./pkg/gocui ./pkg/gui ./pkg/gui/controllers/helpers ./pkg/gui/services/custom_commands -run 'Input|Key|Paste|Menu'
GOTOOLCHAIN=local GOPROXY=off GOFLAGS='-mod=vendor -count=1 -v' just e2e 'filter_and_search/(filter_menu.*|paste_into_menu_filter)'
