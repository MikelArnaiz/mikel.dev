# mikel.dev decisions

This log records what each checkpoint implemented, where it adapted the design, and the evidence available for review. The [implementation spec](mikel-dev-spec.md) defines the acceptance criteria. Add an entry for each subsequent checkpoint with its commit, decisions, and verification results.

## 1a · Build the static homepage

**Implementation commit** `973735e975b9f081f081c90abea51a75f9e0493a` · [Checkpoint 1a](mikel-dev-spec.md#1a-build-the-static-homepage)

| Area | Decision and implementation |
| --- | --- |
| Rendering and tooling | Use the Next.js App Router to prerender `/`, the only content route in this commit. The homepage copy and links are authored in JSX and available in the generated HTML. Pin Node `24.24.0` in `.nvmrc` and `package.json`. Use strict TypeScript and npm with a committed lockfile. Ignore generated output and type files. [Homepage](../app/page.tsx) · [Runtime](../.nvmrc) · [TypeScript](../tsconfig.json) · [Lockfile](../package-lock.json) · [Ignored files](../.gitignore) |
| Styling and layout | Compile local SCSS through the root layout and use Direction D color tokens and system fonts. Fix the site to the light palette for 1a and use an inverted footer. Adopt a `48rem` desktop breakpoint with a 960px shell, 16px mobile and 24px desktop gutters, and 30px and 44px hero headings. [Direction D](DESIGN.md) · [Root layout](../app/layout.tsx) · [Styles](../app/globals.scss) |
| Homepage copy | Lead with Mikel Arnaiz and **Senior Frontend Engineer**. Surface 10+ years of experience, Spain · Remote, and the TypeScript, React, and Next.js stack in the facts strip. Expand the intro into **How I work** and **Collaboration**, using Mikel’s supplied copy about frontend architecture, UX precision, developer experience, and remote communication. [Homepage](../app/page.tsx) |
| Navigation and profiles | Keep the header to the home wordmark and use `mailto:hi@mikel.dev` as the footer contact action. Add LinkedIn and GitHub profile links early in the facts strip and footer. Use the same four facts on desktop and mobile, with **Profiles** as the fourth mobile cell and email in the footer. This adapts the spec’s mobile **Contact** cell. [Home requirements](mikel-dev-spec.md#home) · [Homepage](../app/page.tsx) |
| Link and keyboard behavior | Use native anchors and a logical heading outline. Provide a skip link to the main landmark, mark the home wordmark as the current page, and use 2px focus rings colored for each surface. Profile links follow the Stitch pattern of plain text with teal hover. Reduce transition duration when the user requests reduced motion. [Homepage](../app/page.tsx) · [Styles](../app/globals.scss) |
| Metadata | Set a page-specific title and description and the absolute canonical `https://mikel.dev/`. [Homepage metadata](../app/page.tsx) |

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

| Area | Decision |
| --- | --- |
| Timing | Publish the repository before the selected work ships, so the process (brief, spec, checkpoints and this log) is visible while the site is built. Add a starter README and the license now; [7a](mikel-dev-spec.md#7a-publish-the-repository) completes the README once CI and the cases exist. |
| History | The history is a cleaned copy of the private working repository. Commits use my GitHub noreply address, and the Stitch design exports stay out, because their sample copy doesn't match my verified career history. The layout details they defined are inline in the [spec](mikel-dev-spec.md) and [Direction D](DESIGN.md). |
| License | MIT for the code. The written content, including the CV and case studies, stays © Mikel Arnaiz. |
