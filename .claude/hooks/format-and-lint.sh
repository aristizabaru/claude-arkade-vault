#!/usr/bin/env bash
# Hook PostToolUse (Write|Edit): pasa Prettier y ESLint sobre el archivo tocado.
# exit 2 devuelve stderr a Claude para que corrija lo que no se arregló solo.

file=$(jq -r '.tool_input.file_path // empty')
root=${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}

# Solo archivos existentes dentro del proyecto (y fuera de node_modules).
[[ -f $file && $file == "$root"/* && $file != */node_modules/* ]] || exit 0

# Prettier y ESLint resuelven su configuración e ignorados desde la raíz.
cd "$root" || exit 0

if ! output=$(node_modules/.bin/prettier --write --ignore-unknown "$file" 2>&1); then
  printf 'Prettier falló en %s:\n%s\n' "$file" "$output" >&2
  exit 2
fi

case $file in
  *.js | *.jsx | *.mjs | *.cjs | *.ts | *.tsx | *.mts | *.cts)
    if ! output=$(node_modules/.bin/eslint --fix --no-warn-ignored "$file" 2>&1); then
      printf 'ESLint encontró errores en %s:\n%s\n' "$file" "$output" >&2
      exit 2
    fi
    ;;
esac

exit 0
