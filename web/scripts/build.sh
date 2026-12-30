#!/bin/sh
# Build estático con id único: el HTML lo lleva inlined y version.json lo publica.
set -e
export NEXT_PUBLIC_BUILD_ID="${NEXT_PUBLIC_BUILD_ID:-$(date +%s)}"
export NEXT_PUBLIC_BASE_PATH="${NEXT_PUBLIC_BASE_PATH:-/trato/app}"
export NEXT_PUBLIC_GATEWAY_PROXY="${NEXT_PUBLIC_GATEWAY_PROXY:-https://trato-gateway.facundoromero.workers.dev}"
npx next build
node scripts/version.mjs
node scripts/pruebas.mjs
