#!/usr/bin/env bash
set -euo pipefail

bin/rails test test/models/filter_test.rb test/controllers/filters_controller_test.rb
PARALLEL_WORKERS=1 bin/rails test test/system/back_link_navigation_test.rb:4:17
