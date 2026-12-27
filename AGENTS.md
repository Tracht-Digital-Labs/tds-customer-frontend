# AGENTS.md — tds-customer-frontend

The **customer portal product** (`app.tracht-digital.de`). A standalone Astro app that
composes the core frontend host (`@tracht-digital-labs/tds-core-frontend`) with the
customer-facing extension set, at build time, into one server-rendered Node application.
This repo owns only the composition and the deploy pipeline; the shell, base pages and
features live in published packages. It partially replaces `tds-customer-legacy-frontend`.

## Commands

```bash
npm install --no-package-lock   # needs NPM_TOKEN; never npm ci (win32 lockfile breaks Linux CI)
npm run dev                     # astro dev
npm run type-check              # astro check
npm run test:run                # vitest: composition + SSR invariants
npm run build                   # astro build → dist/, postbuild assembles release/
npm start                       # run release/app.cjs locally
```

## Hard rules

- **Never fork base UI into this repo.** Change the host or tds-shared, release, then repin here.
- The extension set is an **allowlist**: admin-only tooling must never be composed here.
- Adding an extension is three edits: the import, the `extensions` array and `dependencies`.
- `FRONTEND_TARGET=customer` stays on both env vars; `frontendHost` keeps its `layout` option.
- `npm ls @tracht-digital-labs/tds-shared` must show exactly one version.
- No page cache, ever. `vite.ssr.noExternal` covers `@tracht-digital-labs/`.
- `public/.htaccess` never gets `Options +FollowSymLinks`; `tsconfig.json` keeps `release/` excluded.
- Every push to `main` deploys to production via `release.yml` once its checks pass (docs-only pushes excepted).
- Follows the TDS quality standard (`../tds-ops/standards/quality.md`): no AI slop, clean code.

## Topic files

| File | Read before |
|---|---|
| [docs/agents/architecture.md](docs/agents/architecture.md) | Changing the extension set, host options, the wiki or anything visual |
| [docs/agents/deployment.md](docs/agents/deployment.md) | Changing the build, `release/`, workflows or host configuration |
| [docs/agents/testing.md](docs/agents/testing.md) | Changing tests or the composition |

Workspace rules: `../CLAUDE.md`. Legacy replacement status: `../MIGRATION-STATUS.md`.
