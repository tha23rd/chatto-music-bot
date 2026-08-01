.PHONY: install check test run

install:
	bun install

check:
	bunx biome check src test
	bunx tsc --noEmit

test:
	bun test

run:
	bun run src/index.ts
