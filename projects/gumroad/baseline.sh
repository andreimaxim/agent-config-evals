#!/usr/bin/env bash
set -euo pipefail

amp orb services ensure
RAILS_ENV=test DISABLE_SPRING=1 bundle exec rails test test/services/exports/purchase_export_service_test.rb
RAILS_ENV=test DISABLE_SPRING=1 bundle exec rspec spec/services/exports/affiliate_export_service_spec.rb spec/controllers/affiliates_controller_spec.rb:315 spec/controllers/purchases_controller_spec.rb:734:1040:2385
