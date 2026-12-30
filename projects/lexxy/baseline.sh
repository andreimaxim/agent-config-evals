#!/usr/bin/env bash
set -euo pipefail

bin/rails test test/system/attachments/attachment_url_round_trip_test.rb
yarn test:browser:chromium attachments/attachments.test.js paste/links.test.js --workers=1 --retries=0 --reporter=line
