<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Git conventions

husky enforces these on commit and push; follow them so the hooks don't have to.

- **Branches** follow [Conventional Branch 1.1.0](https://conventionalbranch.org): `<type>/<description>`, branched from `main`. Use `feature/` for new work (for example `feature/about-page`), and `bugfix/`, `hotfix/`, `release/` or `chore/` where they fit. The spec also allows `feat/`, `fix/` and the agent prefixes `ai/`, `claude/`, `codex/`, `copilot/` and `cursor/`, but this repository uses the full purpose names. The description is lowercase letters and numbers, words joined by hyphens, with dots only for versions (`release/v1.2.0`).
- **Commits** follow [Conventional Commits](https://www.conventionalcommits.org), as configured in [`commitlint.config.mjs`](commitlint.config.mjs): `<type>(<optional scope>): <summary>`, for example `feat(about): add the CV page` or `docs: record checkpoint 3`. Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Write the summary in lowercase imperative, without a trailing full stop.
- **Pull requests** are squash-merged, so the PR title becomes the commit on `main`: write it as a Conventional Commit too.
- Never push to `main` directly, and never skip the hooks with `--no-verify`.
