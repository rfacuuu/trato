#!/usr/bin/env bash
# Un solo comando para ver Trato andando.
#
#   ./run.sh          corre los tests del contrato y sirve la app en local
#   ./run.sh test     solo los tests del contrato
#   ./run.sh build    compila el wasm del contrato (necesita Stellar CLI 30+)
#
# La app es un export estático: se sirve tal cual la que está en GitHub Pages y
# lee el contrato en Stellar testnet por Soroban RPC. No hace falta wallet,
# claves ni cuentas.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"
PORT="${PORT:-8080}"
MODO="${1:-demo}"

rojo() { printf '\033[31m%s\033[0m\n' "$*"; }
verde() { printf '\033[32m%s\033[0m\n' "$*"; }

tests() {
  if ! command -v cargo >/dev/null 2>&1; then
    rojo "No encuentro cargo. Instalá Rust con https://rustup.rs y volvé a correr esto."
    return 1
  fi
  echo "== Tests del contrato (cargo test --workspace)"
  cargo test --workspace
  verde "Tests OK"
}

build() {
  if ! command -v stellar >/dev/null 2>&1; then
    rojo "Falta Stellar CLI 30 o más nuevo: https://developers.stellar.org/docs/tools/developer-tools/cli"
    rojo "Con eso: rustup target add wasm32v1-none && ./run.sh build"
    return 1
  fi
  echo "== Wasm del contrato (stellar contract build)"
  rustup target add wasm32v1-none >/dev/null 2>&1 || true
  stellar contract build
  verde "Wasm en target/wasm32v1-none/release/trato.wasm"
}

servir() {
  if ! command -v python3 >/dev/null 2>&1; then
    rojo "Falta python3 para servir la app. Cualquier servidor estático sirve: apuntá a la raíz del repo."
    return 1
  fi
  # El export vive en docs/ con la ruta /trato/app/..., así que se sirve un
  # directorio temporal con un symlink "trato" a docs/, que es la raíz del sitio.
  local tmp
  tmp="$(mktemp -d)"
  ln -s "$ROOT/docs" "$tmp/trato"
  trap 'rm -rf "$tmp"' EXIT
  echo
  verde "App:     http://localhost:$PORT/trato/app/proyectos/"
  echo  "Landing: http://localhost:$PORT/trato/"
  echo  "Contrato en Stellar Expert: https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E"
  echo  "Ctrl+C para cortar."
  echo
  python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$tmp"
}

case "$MODO" in
  test)
    tests
    ;;
  build)
    build
    ;;
  demo|"")
    tests || rojo "Sigo con la app igual: los tests no corrieron."
    servir
    ;;
  *)
    rojo "No conozco el modo '$MODO'. Usá: ./run.sh, ./run.sh test o ./run.sh build."
    exit 1
    ;;
esac
