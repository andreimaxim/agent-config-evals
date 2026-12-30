#!/usr/bin/env bash
set -euo pipefail

CARGO_PROFILE_TEST_DEBUG=0 CARGO_PROFILE_TEST_BUILD_OVERRIDE_DEBUG=0 CARGO_INCREMENTAL=0 cargo test --frozen -j2 -p dev_container --lib --config profile.test.package.cranelift-codegen.opt-level=0 --config profile.test.package.wasmtime.opt-level=0 --config profile.test.package.wasmtime-environ.opt-level=0 --config profile.test.package.wasmtime-internal-cranelift.opt-level=0
