#!/usr/bin/env bash
# Rail 2: only the model port talks to a model.
# The check itself lives in check-architecture.ts (same code the test
# calls); this wrapper is what CI and you run.
set -u
exec node --experimental-strip-types "$(dirname "$0")/check-architecture.ts" "$@"
