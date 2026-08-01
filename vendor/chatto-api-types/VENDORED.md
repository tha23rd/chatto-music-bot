# Vendored @chatto/api-types

Generated ConnectRPC + realtime TypeScript clients from the Chatto fork,
vendored because the package is `private: true` upstream and not yet published.
Publishing it is tracked as a fork change; when that lands, this directory is
replaced by a normal registry dependency.

- **Source:** `tha23rd/chatto` @ `0a25d5127b966d2bb122de6417aa30546afac686`
  (`packages/api-types`, built `dist/` output, source maps stripped).
  Re-verified byte-identical against `1e899220` on 2026-08-01 — no proto or
  generated-source changes in between.
- **License:** Apache-2.0 (generated clients are explicitly safe to vendor —
  see AGENTS.md "License Metadata")
- **Runtime dependency:** `@bufbuild/protobuf@1.10.0` (must stay pinned to the
  codegen version)

## Refreshing

```sh
cd ~/dev/chatto/packages/api-types && pnpm build   # or the repo's build task
rm -rf vendor/chatto-api-types/dist
cp -r ~/dev/chatto/packages/api-types/dist vendor/chatto-api-types/dist
cp ~/dev/chatto/packages/api-types/package.json vendor/chatto-api-types/
find vendor/chatto-api-types/dist -name '*.map' -delete
```

Then update the SHA above and run `make check test`.
