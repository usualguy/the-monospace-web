#!/usr/bin/env bash
#
# Run the screenshot tests in the same Linux image CI uses.
#
# Font rasterisation differs between macOS and Linux, so a baseline generated
# on a laptop will never match a GitHub runner. This pins both to the same
# container, which is the only way the committed baselines mean anything.
#
#   tools/visual-docker.sh                  # run the tests
#   tools/visual-docker.sh --update-snapshots   # regenerate baselines
#
set -euo pipefail

cd "$(dirname "$0")/.."

VERSION="$(node -p "require('./package.json').devDependencies['@playwright/test'].replace(/^[^0-9]*/,'')")"
IMAGE="mcr.microsoft.com/playwright:v${VERSION}-noble"

# node_modules lives in a named volume so the host's macOS build (with its
# platform-specific binaries) is not visible to — or clobbered by — the
# container's Linux one.
VOLUME=the-monospace-web-node-modules

echo "image:  $IMAGE"
echo "volume: $VOLUME"

docker run --rm \
  -v "$PWD":/work \
  -v "$VOLUME":/work/node_modules \
  -w /work \
  -e CI=1 \
  "$IMAGE" \
  bash -lc "
    set -e
    npm ci --no-audit --no-fund
    npm run build-storybook
    npx playwright test $*
  "
