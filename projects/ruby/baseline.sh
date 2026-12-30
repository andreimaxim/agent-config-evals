#!/usr/bin/env bash
set -euo pipefail

make -C build -j2 -o extract-gems test-all TEST_EXCLUDES= TESTS='../test/ruby/test_call.rb ../test/ruby/test_keyword.rb ../test/ruby/test_super.rb ../test/ruby/test_syntax.rb'
