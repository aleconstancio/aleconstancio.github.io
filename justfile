set shell := ["bash", "-euo", "pipefail", "-c"]

default: verify

install:
    bun install

unit:
    bun test src/

check:
    bun run check

build:
    bun run build

test:
    bun run test

verify: unit check build test

ci: verify
