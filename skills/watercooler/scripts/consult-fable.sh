#!/usr/bin/env bash
# Fable advisor lane. Claude Code resolves the rolling alias on each consultation.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec bash "$SCRIPT_DIR/consult-claude-model.sh" fable "$@"
