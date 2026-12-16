#!/bin/bash
# Builds vendor/asr-<version>/: the speech library and its WebAssembly engine
# for the memorization check, so the app never downloads code from elsewhere.
# Usage: tools/build_asr_vendor.sh
set -euo pipefail
VERSION="4.2.0"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/vendor/asr-$VERSION"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

(cd "$WORK" && npm install --ignore-scripts --no-audit --no-fund --no-save \
  "@huggingface/transformers@$VERSION" esbuild@0.25 >/dev/null)
MODULES="$WORK/node_modules"
ORT="$MODULES/onnxruntime-web"

rm -rf "$OUT"
mkdir -p "$OUT"
"$MODULES/.bin/esbuild" "$MODULES/@huggingface/transformers/dist/transformers.web.js" \
  --bundle --format=esm --platform=browser --minify --legal-comments=eof \
  --log-level=warning --outfile="$OUT/transformers.js"

# Plain build: Safari and the iPhone app. Asyncify build: other browsers.
for f in ort-wasm-simd-threaded ort-wasm-simd-threaded.asyncify; do
  cp "$ORT/dist/$f.mjs" "$ORT/dist/$f.wasm" "$OUT/"
done

cp "$MODULES/@huggingface/transformers/LICENSE" "$OUT/LICENSE-transformers.txt"
cat > "$OUT/NOTICE.txt" <<NOTE
transformers.js $VERSION (Hugging Face), Apache License 2.0, see LICENSE-transformers.txt
ONNX Runtime Web (Microsoft), MIT License: https://github.com/microsoft/onnxruntime/blob/main/LICENSE
Built by tools/build_asr_vendor.sh
NOTE
du -sh "$OUT"; ls -l "$OUT"
