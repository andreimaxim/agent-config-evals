#!/usr/bin/env bash
set -euo pipefail

cmake -S . -B build/orb '-DSTATICALLY_LINK_EXTENSIONS=core_functions;json'
cmake --build build/orb -j 2 --target shell test_loadable_extension
for f in test/sql/window/{test_basic_window,test_dense_rank,test_window_rows}.test; do build/orb/test/unittest "$f" || exit 1; done
