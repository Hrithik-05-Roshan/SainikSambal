#!/usr/bin/env bash
set -euo pipefail

echo "=== Sainik Sambal Preflight Verification ==="

required_files=(
  "README.md"
  "SECURITY.md"
  "Dockerfile"
  ".env.example"
  ".github/workflows/ci.yml"
  "docs/architecture.md"
  "docs/decisions.md"
  "docs/accessibility-results.md"
  "docs/traceability-matrix.md"
)

for file in "${required_files[@]}"; do
  if [[ ! -f "$file" ]]; then
    echo "ERROR: Missing required file: $file" >&2
    exit 1
  fi
done

if git ls-files --error-unmatch .env >/dev/null 2>&1; then
  echo "ERROR: .env must never be tracked by git" >&2
  exit 1
fi

echo "Checking source file line limits (<= 250 lines)..."
while IFS= read -r -d '' file; do
  lines=$(wc -l < "$file")
  if (( lines > 250 )); then
    echo "ERROR: $file has $lines lines (limit 250)" >&2
    exit 1
  fi
done < <(find server/src client/src -type f \( -name '*.ts' -o -name '*.tsx' \) -print0)

echo "Checking for forbidden debug or type-escape patterns..."
if grep -rnE "console\.log\(|:\s*any\b|\bas\s+any\b|@ts-ignore|@ts-nocheck|eslint-disable|\b(TODO|FIXME|HACK)\b" server/src client/src; then
  echo "ERROR: Forbidden pattern detected in source files" >&2
  exit 1
fi

echo "Checking README required sections..."
for heading in "## Problem Statement & Solution Alignment" "## API Endpoints" "## Quick Start" "## Security" "## Accessibility"; do
  if ! grep -qF "$heading" README.md; then
    echo "ERROR: README.md missing section: $heading" >&2
    exit 1
  fi
done

echo "Running toolchain gates..."
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
npm audit --omit=dev --audit-level=high

echo "=== Preflight PASSED ==="
