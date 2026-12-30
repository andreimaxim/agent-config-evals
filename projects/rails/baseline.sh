#!/usr/bin/env bash
set -euo pipefail

cd activerecord && ARCONN=postgresql bin/test test/cases/associations/association_scope_limit_test.rb
