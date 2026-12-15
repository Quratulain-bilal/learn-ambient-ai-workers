#!/usr/bin/env bash
# Rail 2: only the model port talks to a model.
# Fails on any model-client import outside src/models/, however it is written:
# a static import (either quote style), a dynamic import() or a require().
set -u
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root" || exit 1

pattern='(from|import\(|require\()\s*["'"'"'](@earendil-works/pi-ai|groq-sdk|@anthropic-ai/sdk|@openai/agents-openai|openai)([/"'"'"'])'

violations="$(grep -rnE "$pattern" src sources --include='*.ts' --exclude-dir=models || true)"

if [ -n "$violations" ]; then
  echo "FAIL: a model client is imported outside src/models/ (rail 2):"
  echo "$violations"
  exit 1
fi

echo "PASS: only src/models/ talks to a model"
