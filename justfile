set shell := ["bash", "-euo", "pipefail", "-c"]

default: verify

install:
    bun install

check:
    bun run check

build:
    bun run build

test:
    bun run test

verify: check build test

ci: verify
