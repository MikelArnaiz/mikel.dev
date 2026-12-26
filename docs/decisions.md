# mikel.dev decisions

This log records what each checkpoint implemented, where it adapted the design, and the evidence available for review. The [implementation spec](mikel-dev-spec.md) defines the acceptance criteria. Add an entry for each subsequent checkpoint with its commit, decisions, and verification results.

## 1a · Build the static homepage

**Implementation commit** `973735e975b9f081f081c90abea51a75f9e0493a` · [Checkpoint 1a](mikel-dev-spec.md#1a-build-the-static-homepage)

| Area                       | Decision and implementation                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rendering and tooling      | Use the Next.js App Router to prerender `/`, the only content route in this commit. The homepage copy and links are authored in JSX and available in the generated HTML. Pin Node `24.24.0` in `.nvmrc` and `package.json`. Use strict TypeScript and npm with a committed lockfile. Ignore generated output and type files. [Homepage](<../app/(home)/page.tsx>) · [Runtime](../.nvmrc) · [TypeScript](../tsconfig.json) · [Lockfile](../package-lock.json) · [Ignored files](../.gitignore) |
| Styling and layout         | Compile local SCSS through the root layout and use Direction D color tokens and system fonts. Fix the site to the light palette for 1a and use an inverted footer. Adopt a `48rem` desktop breakpoint with a 960px shell, 16px mobile and 24px desktop gutters, and 30px and 44px hero headings. [Direction D](DESIGN.md) · [Root layout](../app/layout.tsx) · [Styles](../app/globals.scss)                                                                                                  |
| Homepage copy              | Lead with Mikel Arnaiz and **Senior Frontend Engineer**. Surface 10+ years of experience, Spain · Remote, and the TypeScript, React, and Next.js stack in the facts strip. Expand the intro into **How I work** and **Collaboration**, using Mikel’s supplied copy about frontend architecture, UX precision, developer experience, and remote communication. [Homepage](<../app/(home)/page.tsx>)                                                                                            |
| Navigation and profiles    | Keep the header to the home wordmark and use `mailto:hi@mikel.dev` as the footer contact action. Add LinkedIn and GitHub profile links early in the facts strip and footer. Use the same four facts on desktop and mobile, with **Profiles** as the fourth mobile cell and email in the footer. This adapts the spec’s mobile **Contact** cell. [Home requirements](mikel-dev-spec.md#home) · [Homepage](<../app/(home)/page.tsx>)                                                            |
| Link and keyboard behavior | Use native anchors and a logical heading outline. Provide a skip link to the main landmark, mark the home wordmark as the current page, and use 2px focus rings colored for each surface. Profile links follow the Stitch pattern of plain text with teal hover. Reduce transition duration when the user requests reduced motion. [Homepage](<../app/(home)/page.tsx>) · [Styles](../app/globals.scss)                                                                                       |
| Metadata                   | Set a page-specific title and description and the absolute canonical `https://mikel.dev/`. [Homepage metadata](<../app/(home)/page.tsx>)                                                                                                                                                                                                                                                                                                                                                      |

### Review evidence

Verified on 2026-12-14 from a clean checkout of the implementation commit on macOS with Node `24.24.0` and npm `11.21.3`.

- `npm ci --offline`, `npm run typecheck`, and `npm run build` passed. The tracked lockfile and `strict: true` were confirmed. Next.js reported `○ /` as static, and the generated HTML contained the homepage copy, title, description, canonical, skip target, and `mailto:hi@mikel.dev`.
- Chromium at 320px, 390px, 768px, and 1280px confirmed that the content and links render with JavaScript disabled, the skip link moves focus to the main landmark, and the links show visible keyboard focus. The page had no horizontal overflow at those widths. The email check confirmed the `mailto:` destination in the page.
- Axe reported zero violations for the configured WCAG AA rules at 390px and 1280px. Profile hover colors on both surfaces and reduced-motion behavior were also verified.

The restricted sandbox blocked the local port used by Turbopack’s Sass worker. The build passed in a fresh checkout with local port access. npm also emitted a non-blocking install-script warning for `@parcel/watcher@2.6.0`.

### Handoff to later checkpoints

- [1b](mikel-dev-spec.md#1b-deploy-the-homepage) records the deployed commit and production checks for HTTPS, redirects, and the live contact path. The evidence above covers the local build.
- [2](mikel-dev-spec.md#2-publish-about-and-the-html-cv) adds `/about` and **View CV**. [3](mikel-dev-spec.md#3-add-prettier) adds Prettier code formatting.
- [Milestone 7](mikel-dev-spec.md#milestone-7-interaction-polish) covers interaction polish. [4b](mikel-dev-spec.md#4b-add-lightweight-browser-accessibility-and-link-checks) adds browser, accessibility, and link checks in CI.
- [6d](mikel-dev-spec.md#6d-prepare-and-approve-work-cases-in-a-release-preview) reviews the homepage proof point and case evidence. [6e](mikel-dev-spec.md#6e-publish-selected-work) publishes **View selected work**, the featured cases, and extends the metadata assets from [5b](mikel-dev-spec.md#5b-add-metadata-and-improve-discoverability). The two profile links are already present on Home.

## Repository published early

**Decided** 2026-12-18 · Former checkpoint 7a, now [5a](mikel-dev-spec.md#5a-improve-repository-credibility-and-documentation)

| Area    | Decision                                                                                                                                                                                                                                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Timing  | Publish the repository before the selected work ships, so the process (brief, spec, checkpoints and this log) is visible while the site is built. Add a starter README and the license now. The original plan completed the README once CI and the cases existed. See the roadmap revision below for the updated timing.      |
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

## Roadmap revision after milestone 3

**Decided** 2026-12-22 · [Revised milestones](mikel-dev-spec.md#milestones-and-checkpoints)

Preparing the professional case studies requires time to verify wording, ownership and figures. The current public Home and About routes can mature independently while that content is prepared. Bring forward engineering quality and repository credibility, group the complete Work feature in one milestone, and finish the interaction polish afterwards. Keep the existing Work feature branches available for later review and integration against the revised checkpoints.

| Original checkpoint | Revised checkpoint | Decision                                                                                                                                                                          |
| ------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5a                  | 4a                 | Add baseline CI independently of Work. Add schema tests with content validation.                                                                                                  |
| 5c                  | 4b                 | Begin with lightweight smoke, accessibility and internal link checks for Home and About. Extend coverage as Work and new interactions ship.                                       |
| New                 | 4c                 | Refactor the global stylesheet into SCSS modules after the regression checks are in place.                                                                                        |
| 5d                  | 4d                 | Replace recurring Lighthouse CI budgets with a manual performance review. Include browser compatibility and investigated legacy JavaScript, and measure meaningful optimizations. |
| 7a                  | 5a                 | Improve the existing public repository and link it from Home before the cases are published.                                                                                      |
| 6b (metadata)       | 5b                 | Add metadata and share previews to the existing public routes, then extend them when Work ships.                                                                                  |
| 4a                  | 6a, 6c             | Review flexible MDX loading and rendering separately from Zod validation of the published collection.                                                                             |
| 4b                  | 6b                 | Review the Work templates using fictional samples, then integrate schema validation.                                                                                              |
| 6a, 6b (cases)      | 6d, 6e             | Review the actual cases and clearance, then publish selected work and its metadata.                                                                                               |
| 5b                  | Milestone 7        | Review interaction polish as the final milestone.                                                                                                                                 |

Milestones 1–3 retain their identifiers and scope. Remaining checkpoints follow the revised roadmap and can proceed independently when their prerequisites are met. The historical handoff links above now point to the revised checkpoint equivalents.

## 4c · Refactor styles into SCSS modules

[Checkpoint 4c](mikel-dev-spec.md#4c-refactor-styles-into-scss-modules) · Initial module refactor `823aff6` · Class composition `7c7f5e3` · Component directory follow-up

- Keep global design tokens, document styles, and resets in `app/globals.scss`. Share layout classes in `styles/layout.module.scss` and Sass mixins and breakpoints in `styles/_shared.scss`.
- Colocate each shared component with its SCSS module inside its own directory under `components/`, using the existing kebab-case file names and named component exports. Use `clsx` to compose classes where needed. [Component structure](../README.md#project-structure)
- Implement the [typography scale](DESIGN.md#typography) for Home, About and shared components using responsive `rem` sizes, unitless line heights, bounded prose widths and a reflowing fact strip.
- Share display, section heading, subheading, lead, body and metadata sizes across Home and About. Use the same section heading scale in the footer and a more compact job title size in the CV.

### Review evidence

Verified the component directory follow-up on 2026-12-23 with Node `24.24.0`. Lint, typechecking, formatting and the production build passed. Both `/` and `/about` are prerendered. All 12 Playwright checks passed across desktop (1280px) and mobile (390px), including the navigation, keyboard focus, internal links, overflow and axe accessibility checks.

After applying the typography scale, lint, formatting, the production build and all 12 Playwright checks passed again. Additional Chromium checks confirmed the rendered heading and prose sizes, reading widths, zero horizontal overflow and zero axe violations at 320px, 390px, 768px and 1280px, plus 384px and 640px (the effective viewport widths at 200% zoom from 768px and 1280px). Both light and dark preferences were checked. Reviewed screenshots of Home and About at 390px and 1280px.

After sharing the type scale across Home and About, lint, formatting, the production build and all 12 Playwright checks passed again. Chromium verified role sizes, overflow and axe accessibility across all 24 route, viewport and color-scheme combinations. Reviewed both pages at 320px, 390px, 768px and 1280px and confirmed the existing reading widths.

## 5a · Improve repository credibility and documentation

**Implementation commit** `2622c85b04f0d4264dd43fddbd1b6f817be30058` · [Checkpoint 5a](mikel-dev-spec.md#5a-improve-repository-credibility-and-documentation)

- Opted for a concise [README](../README.md) focused on the live site, CI, engineering quality and minimal setup. The [brief](mikel-dev-brief.md) and [spec](mikel-dev-spec.md) reflect this scope.
- Place the repository callout after Collaboration on [Home](<../app/(home)/page.tsx>), before the footer. This gives reviewers concrete supporting evidence after **How I work**, while the opening action leads to the CV and the About page stays focused on career history. Use the existing Direction D panel style and secondary link treatment in the [Home SCSS module](<../app/(home)/home.module.scss>), following the refactor in checkpoint 4c. The Work index will include its own repository callout when published.
- Link to the implemented CI and browser checks, and record manual verification evidence. Link to the performance review when checkpoint 4d lands.

### 5a verification

Verified on 2026-12-23 with Node `24.24.0` and npm `11.21.3` on macOS, using a fresh local clone of `main` (`a7ecc37f2577e3168241e6a0099644df1d6248c8`) with the checkpoint changes applied.

- `npm ci`, `npm run lint`, `npm run format:check`, `npm run typecheck` and `npm run build` passed. npm reported existing peer dependency and install-script allowlist warnings. Next.js reported `/` and `/about` as statically prerendered pages. Both responded with HTTP 200 in the development and production servers.
- The Home repository callout appeared in the initial HTML, with the CV as the sole hero action. With JavaScript disabled, Chromium at 320px, 390px, 768px and 1280px confirmed that the callout stacks on mobile and aligns the link beside its text on desktop. The 44px-tall link was keyboard reachable with a 2px focus ring and had the expected hover and reduced-motion states, with no horizontal overflow and working CV navigation. Axe reported zero WCAG 2.0/2.1 A/AA violations on Home and About at 390px and 1280px.
- README file and section links resolved locally. [The baseline CI run on `main`](https://github.com/MikelArnaiz/mikel.dev/actions/runs/51176112454) completed successfully. Gitleaks detected no credentials in the 37 commits reachable from the local `origin` remote-tracking branches or in the checkpoint changes.
- Home and About on [mikel.dev](https://mikel.dev) returned HTTP 200 from Vercel. Their contact links point to `hi@mikel.dev`, and the domain has MX records. Mail delivery has not been tested. The GitHub profile returned HTTP 200. LinkedIn returned HTTP 999 for the localized and canonical profile URLs, preventing automated confirmation of the destination.
- [LICENSE](../LICENSE) contains the MIT grant for the code and reserves rights to the written content. GitHub classifies the combined license file as `Other`.
- Reverified on 2026-12-24 after rebasing onto `main` (`5b572bd`), which includes the browser checks and SCSS modules. From a clean clone, installation, lint, formatting, type checking and the production build passed, along with all 12 Playwright checks. Additional Chromium checks at 320px, 390px, 768px and 1280px confirmed the repository destination, callout layout, keyboard focus, hover, reduced-motion behavior and absence of horizontal overflow with JavaScript disabled.

### Pending public repository review

The [repository](https://github.com/MikelArnaiz/mikel.dev) remains private pending review. Before publication, update its topics and homepage to `https://mikel.dev`, then verify anonymous access, the live repository link and CI results.

## 5b · Add metadata and improve discoverability

**Implementation commit** `21ad327d93a4a04685eec563634291503bcd11e5` · [Checkpoint 5b](mikel-dev-spec.md#5b-add-metadata-and-improve-discoverability)

- Use a shared canonical origin in the [root layout](../app/layout.tsx) and centralize the Home and About copy and social image alt text in [site constants](../constants/site.ts). Use a concise version of the Home positioning text in its social card, and retain distinct page metadata and large-image Twitter cards.
- Use British English for the public copy, the HTML document language (`en-GB`) and Open Graph locale (`en_GB`).
- Restore the Home repository callout and confirm its GitHub link appears in the prerendered HTML.
- Generate distinct 1200 × 630 PNG social cards at build time using Next.js `ImageResponse` and a [shared layout](../app/social-card.tsx) based on Direction D's light palette, teal accent and inverted footer. Use Mikel's adaptive [typographic SVG favicon](../app/icon.svg) and echo its mint-teal dot in the footer wordmark.
- Allow crawling through [robots.txt](../app/robots.ts), including access to the About page so crawlers can read its existing `noindex` directive. List only `https://mikel.dev/` in the [sitemap](../app/sitemap.ts) while the About copy awaits approval for indexing. Extend the sitemap and page metadata when Work is published in 6e.

### Review evidence

Verified locally on 2026-12-26 with Node `24.24.0` and npm `11.21.3` on macOS.

- Lint, formatting, type checking and the production build passed. Next.js prerendered both pages, both social images, the favicon, robots.txt and sitemap.xml.
- All 16 Playwright checks passed across desktop and mobile, including the [metadata checks](../tests/browser/metadata.spec.ts) with JavaScript disabled. They verified absolute canonical and social URLs, distinct page metadata and PNG images, image dimensions, Twitter card metadata, favicon responses and consistency between the sitemap and the About indexing policy.
- Inspected both generated PNGs visually. The social cards render at 1200 × 630 and weigh approximately 48 KB (Home) and 45 KB (About). Verified that the prerendered 658-byte SVG favicon matches the supplied asset exactly.

Production verification of the deployed metadata, social previews, sitemap and robots.txt is pending deployment of this checkpoint. Approval of the About copy is pending before enabling its indexing and adding its canonical URL to the sitemap.
