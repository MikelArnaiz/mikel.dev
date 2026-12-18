# mikel.dev decisions

This log records what each checkpoint implemented, where it adapted the design, and the evidence available for review. The [implementation spec](mikel-dev-spec.md) defines the acceptance criteria. Add an entry for each subsequent checkpoint with its commit, decisions, and verification results.

## 1a · Build the static homepage

**Implementation commit** `973735e975b9f081f081c90abea51a75f9e0493a` · [Checkpoint 1a](mikel-dev-spec.md#1a-build-the-static-homepage)

| Area                       | Decision and implementation                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Rendering and tooling      | Use the Next.js App Router to prerender `/`, the only content route in this commit. The homepage copy and links are authored in JSX and available in the generated HTML. Pin Node `24.24.0` in `.nvmrc` and `package.json`. Use strict TypeScript and npm with a committed lockfile. Ignore generated output and type files. [Homepage](../app/page.tsx) · [Runtime](../.nvmrc) · [TypeScript](../tsconfig.json) · [Lockfile](../package-lock.json) · [Ignored files](../.gitignore) |
| Styling and layout         | Compile local SCSS through the root layout and use Direction D color tokens and system fonts. Fix the site to the light palette for 1a and use an inverted footer. Adopt a `48rem` desktop breakpoint with a 960px shell, 16px mobile and 24px desktop gutters, and 30px and 44px hero headings. [Direction D](DESIGN.md) · [Root layout](../app/layout.tsx) · [Styles](../app/globals.scss)                                                                                         |
| Homepage copy              | Lead with Mikel Arnaiz and **Senior Frontend Engineer**. Surface 10+ years of experience, Spain · Remote, and the TypeScript, React, and Next.js stack in the facts strip. Expand the intro into **How I work** and **Collaboration**, using Mikel’s supplied copy about frontend architecture, UX precision, developer experience, and remote communication. [Homepage](../app/page.tsx)                                                                                            |
| Navigation and profiles    | Keep the header to the home wordmark and use `mailto:hi@mikel.dev` as the footer contact action. Add LinkedIn and GitHub profile links early in the facts strip and footer. Use the same four facts on desktop and mobile, with **Profiles** as the fourth mobile cell and email in the footer. This adapts the spec’s mobile **Contact** cell. [Home requirements](mikel-dev-spec.md#home) · [Homepage](../app/page.tsx)                                                            |
| Link and keyboard behavior | Use native anchors and a logical heading outline. Provide a skip link to the main landmark, mark the home wordmark as the current page, and use 2px focus rings colored for each surface. Profile links follow the Stitch pattern of plain text with teal hover. Reduce transition duration when the user requests reduced motion. [Homepage](../app/page.tsx) · [Styles](../app/globals.scss)                                                                                       |
| Metadata                   | Set a page-specific title and description and the absolute canonical `https://mikel.dev/`. [Homepage metadata](../app/page.tsx)                                                                                                                                                                                                                                                                                                                                                      |

### Review evidence

Verified on 2026-12-14 from a clean checkout of the implementation commit on macOS with Node `24.24.0` and npm `11.21.3`.

- `npm ci --offline`, `npm run typecheck`, and `npm run build` passed. The tracked lockfile and `strict: true` were confirmed. Next.js reported `○ /` as static, and the generated HTML contained the homepage copy, title, description, canonical, skip target, and `mailto:hi@mikel.dev`.
- Chromium at 320px, 390px, 768px, and 1280px confirmed that the content and links render with JavaScript disabled, the skip link moves focus to the main landmark, and the links show visible keyboard focus. The page had no horizontal overflow at those widths. The email check confirmed the `mailto:` destination in the page.
- Axe reported zero violations for the configured WCAG AA rules at 390px and 1280px. Profile hover colors on both surfaces and reduced-motion behavior were also verified.

The restricted sandbox blocked the local port used by Turbopack’s Sass worker. The build passed in a fresh checkout with local port access. npm also emitted a non-blocking install-script warning for `@parcel/watcher@2.6.0`.

### Handoff to later checkpoints

- [1b](mikel-dev-spec.md#1b-deploy-the-homepage) records the deployed commit and production checks for HTTPS, redirects, and the live contact path. The evidence above covers the local build.
- [2](mikel-dev-spec.md#2-publish-about-and-the-html-cv) adds `/about` and **View CV**. [3](mikel-dev-spec.md#3-add-prettier) adds Prettier code formatting.
- [5b](mikel-dev-spec.md#5b-add-the-theme-control-and-copy-email-feedback) adds the system-aware theme control and copy-email feedback. [5c](mikel-dev-spec.md#5c-add-browser-accessibility-and-link-checks) adds browser, accessibility, and link checks in CI.
- [6a](mikel-dev-spec.md#6a-provide-and-approve-work-cases-in-a-release-preview) reviews the homepage proof point and case evidence. [6b](mikel-dev-spec.md#6b-publish-the-cases-navigation-and-metadata) publishes **View selected work**, the featured cases, and the remaining metadata assets. The two profile links are already present on Home.

## Repository published early

**Decided** 2026-12-18 · [Checkpoint 7a](mikel-dev-spec.md#7a-publish-the-repository)

| Area    | Decision                                                                                                                                                                                                                                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Timing  | Publish the repository before the selected work ships, so the process (brief, spec, checkpoints and this log) is visible while the site is built. Add a starter README and the license now; [7a](mikel-dev-spec.md#7a-publish-the-repository) completes the README once CI and the cases exist.                               |
| History | The history is a cleaned copy of the private working repository. Commits use my GitHub noreply address, and the Stitch design exports stay out, because their sample copy doesn't match my verified career history. The layout details they defined are inline in the [spec](mikel-dev-spec.md) and [Direction D](DESIGN.md). |
| License | MIT for the code. The written content, including the CV and case studies, stays © Mikel Arnaiz.                                                                                                                                                                                                                               |

## 3 · Add Prettier

**Implementation** [#1](https://github.com/MikelArnaiz/mikel.dev/pull/1) (setup, merge commit `a980333028132bba31ffa7a9047be2478b26f32f`) and [#2](https://github.com/MikelArnaiz/mikel.dev/pull/2) (formatting, squashed commit `efd5071c59249d1317de85c436a73e7ea814a1ec`) · [Checkpoint 3](mikel-dev-spec.md#3-add-prettier)

| Area                | Decision and implementation                                                                                                                                                                                                                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Prettier            | Pin Prettier `3.10.2` and keep its defaults with an empty config, so editors detect it. Ignore `package-lock.json`; Prettier already skips everything in `.gitignore`. Add `npm run format` and `npm run format:check`. [Config](../.prettierrc.json) · [Ignore file](../.prettierignore) · [Scripts](../package.json)                                                               |
| Formatting          | Reformat the codebase in a separate pull request that contains only the output of `npm run format`, and list its squashed commit in `.git-blame-ignore-revs`. Blame then skips the reformatting without also hiding this setup. GitHub reads the file automatically; locally, run `git config blame.ignoreRevsFile .git-blame-ignore-revs`. [Ignore list](../.git-blame-ignore-revs) |
| Pre-commit          | Follow Prettier's lint-staged option: husky `9.1.7` runs lint-staged `17.6.3`, which runs `prettier --write --ignore-unknown` on staged files. Set it up by hand rather than with `npx mrm@2 lint-staged`, which installs whatever versions are latest; the result is the same configuration with pinned versions. [Pre-commit](../.husky/pre-commit)                                |
| Dependency versions | Pin exact versions that had been published for at least two weeks, which avoids installing a release in the window when a compromised package is usually caught.                                                                                                                                                                                                                     |
| Hooks path          | husky sets `core.hooksPath` to `.husky/_` for this repository and installs the hooks on `npm install`. Global hooks configured elsewhere no longer run here, so the commit email check moves from a manually installed hook to [`.husky/pre-push`](../.husky/pre-push).                                                                                                              |

### Review evidence

Verified on 2026-12-18 on macOS with Node `22.22.0` and npm `10.9.4`. The project pins Node `24.24.0`; npm doesn't enforce `engines`, and the checks passed on Node 22.

- From a clean clone, `npm ci` installed the hooks (`core.hooksPath` set to `.husky/_`), and `npm run typecheck` and `npm run build` passed. Next.js reported `/` and `/about` as static. `npm run format:check` lists the files that the formatting change reformats.
- A deliberately misformatted file made `npm run format:check` fail with exit code 1, and `npm run format` fixed it.
- Committing a misformatted file on a throwaway branch stored the formatted version, which shows the pre-commit hook works.
- Through husky, the pre-push hook refused commits with a work email (exit code 1) and allowed the cleaned history (exit code 0).
- The formatting pull request changed whitespace and line breaks only, in 10 files. The built HTML for `/` and `/about` was identical before and after it, apart from build hashes, and `npm run format:check` passes on `main`.
- With the ignore list, `git blame` attributes a reformatted line in `app/globals.scss` to the commit that wrote it, not to the formatting commit.

## Git conventions

**Decided** 2026-12-18

| Area     | Decision and implementation                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Commits  | Enforce [Conventional Commits](https://www.conventionalcommits.org) with commitlint `21.3.0` and its conventional config, run by a husky `commit-msg` hook. Turn off the body and footer line-length limits: bodies keep each paragraph on one line, as GitHub writes squash messages, and five commits already on `main` break the 100-character limit. [Config](../commitlint.config.mjs) · [Hook](../.husky/commit-msg)                 |
| Branches | Check branch names in the existing pre-push hook against [Conventional Branch 1.1.0](https://conventionalbranch.org): `<type>/<description>` with the spec's types, lowercase letters and numbers, hyphens between words and dots for versions. `main`, `master` and `develop` are exempt, as the spec's trunk branches. A pre-push check is enough, because a branch name only matters once it reaches GitHub. [Hook](../.husky/pre-push) |
| Agents   | Write the conventions in [AGENTS.md](../AGENTS.md#git-conventions), so Codex and Claude get them right first instead of learning them from a rejected commit. The section sits outside the blocks that `next dev` regenerates.                                                                                                                                                                                                             |
| Scope    | The hooks only run locally and can be skipped with `--no-verify`. Pull request titles, which become the squashed commits on `main`, aren't checked yet; a GitHub check on titles and branch names can follow.                                                                                                                                                                                                                              |

### Review evidence

- commitlint accepted `feat: add x` and `docs(readme): explain hooks`, rejected `Add stuff`, `feat:missing space` and `Fix: x`, and passes on every commit on `main`.
- The pre-push hook accepted `feature/about-page`, `feat/x`, `release/v1.2.0`, `chore/upgrade-node-v20.11`, `claude/security-patch`, `main` and `develop`, and refused `Feature/Add`, `fix/header_bug`, `feature/new--login`, `release/v1.-2.0`, `feature/-x`, `release/v1.2.0.`, `unknown/task`, `feature/` and `wip`.

## 4a · Build the case content schema and loader

**Implementation commits** `1d4b23ef7bc916fa78d1dceca3a832b568d6752e` and `603e56a74cd41dc4751d5d0e333bc82a6785a209` · [Checkpoint 4a](mikel-dev-spec.md#4a-build-the-case-content-schema-and-loader)

| Area                    | Decision and implementation                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Content format          | Use MDX for Markdown, fenced code and future React component support. Parse YAML frontmatter with `remark-frontmatter` and `yaml`, and compile MDX syntax with `@mdx-js/mdx`. Pin all direct dependencies to exact versions released more than two weeks ago. [Dependencies](../package.json)                                                                                                                      |
| Metadata and evidence   | Use strict Zod objects and a discriminated outcome union. Require baseline, measurement scope and evidence source on every quantitative outcome. The body supplies five required sections for context, contribution, tradeoffs, outcome and reflection, with success criteria in context. [Schema](../lib/work/schema.mts) · [Content contract](case-content.md)                                                   |
| Collection and ordering | Load the direct `.mdx` files in `content/work/`. Require canonical unique slugs and a positive editorial order, with ties sorted by slug. Return validated metadata, the authored MDX body and exact slug lookup. Keep the two marked fictional samples in `content/samples/` for explicit fixture loading. [Loader](../lib/work/loader.mts)                                                                       |
| Build and tests         | Validate the entire published collection from Next.js's production-build phase, including when `next build` is run directly. Use Node 24's native TypeScript execution for the `.mts` loader and Node test runner, included in the existing strict TypeScript configuration. [Build configuration](../next.config.mjs) · [Loader tests](../lib/work/loader.test.mts) · [Schema tests](../lib/work/schema.test.mts) |

### Review evidence

Verified on 2026-12-18 on macOS with Node `24.24.0` and npm `11.21.3`.

- `npm ci` installed from the committed lockfile and reported zero vulnerabilities. The existing `@parcel/watcher` install-script warning was non-blocking.
- `npm test` passed all 14 tests, covering both outcome kinds, both fixtures, deterministic order and lookup, published collection isolation, missing and malformed frontmatter, missing fields, invalid and duplicate slugs, incomplete quantitative evidence, article structure, MDX syntax and source preservation.
- For a controlled failure, copied the quantitative sample to `content/work/temporary-invalid.mdx` and removed `outcome.measurementScope`. `npm run build` exited with code 1 before compiling. Its diagnostic included `content/work/temporary-invalid.mdx: outcome.measurementScope: Invalid input: expected string, received undefined`.
- Removed the temporary source and ran `npm test`, `npm run typecheck`, `npm run format:check` and `npm run build` successfully. Next.js prerendered `/` and `/about`. The generated app output contains neither preview slug, and the published directory contains only its `.gitkeep`.

The [content contract](case-content.md) and two schema-valid samples are ready for review before checkpoint 4b.
