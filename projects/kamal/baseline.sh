#!/usr/bin/env bash
set -euo pipefail

bundle _2.6.5_ exec bin/test test/{configuration,commands,cli}/accessory_test.rb
