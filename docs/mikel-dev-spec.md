Implement only the checkpoint I name. Run its verification steps, report the evidence and any blockers, then stop for my review before starting the next checkpoint.

# mikel.dev implementation spec

The [project brief](mikel-dev-brief.md) governs the goals, launch scope and engineering requirements. This spec defines the implementation milestones and acceptance criteria. [Direction D](DESIGN.md), the design system in this repository, governs visual and interaction decisions. Direction D was chosen from design explorations made in Stitch. Those mockups are kept outside this repository, so this spec inlines the layout details they defined. If implementation reveals a needed scope change, raise it for review and update the brief in the same commit as the agreed change.

Use the [case-study content requirements](#case-study-content) and the brief's [evidence and confidentiality requirements](mikel-dev-brief.md#hiring-manager-path) to select, write and assess work cases.

The first release puts the homepage and one contact link on mikel.dev. Later milestones give recruiters a verified HTML career summary, hiring managers two finished professional cases, and engineers a consistently formatted public repository they can run and inspect. Keep the work to the portfolio and its case-study publishing needs. The brief excludes a CMS, database, auth, comments, analytics dashboards, blog features beyond case-study needs, heavy motion libraries and wedding-site content.

## Repository baseline

Milestones 1–3 are implemented on `main`, which contains the Next.js app, the Home and About routes, strict TypeScript, a pinned runtime, the lockfile, Prettier, and Git hooks. The repository is already public with a starter README and MIT license for the code. See the [decisions log](decisions.md) for prior review evidence and changes to the roadmap. The engineering quality and repository checkpoints can proceed on this baseline independently of the unmerged Work implementation and the preparation of professional cases.

## Design gaps and scope conflicts

The Stitch mockups for Direction D differ from the brief in places. This table records each difference and how the implementation resolves it.

| Input finding                                                                                                                                                                                                                                                                          | Implementation decision                                                                                                                                                                                                                | Checkpoints           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| The Work mockup includes a second grid. The brief calls for two finished cases. The mobile home mockup also omits skill tags.                                                                                                                                                          | Publish one grid of two cases and show a few relevant tags on every card at both widths. Additional cases belong to a later iteration.                                                                                                 | 6b, 6e                |
| Stitch uses **View proof of work** and prototype fragment links. The exported brief also uses **résumé** where the current brief uses **CV**.                                                                                                                                          | Add **View CV** when the HTML career summary goes live and **View selected work** when the cases go live. Keep **Proof of work** as the visual section and index heading.                                                              | 2, 6e                 |
| The mockups include sample claims and code, placeholder career dates and a PDF action with no file. The detail mockup leaves team ownership, success criteria, baseline, measurement scope and evidence source implicit or absent.                                                     | Verify career and case claims before publication. Label samples in previews. Drop the PDF action: the CV is HTML only (see [About & CV](#about--cv)).                                                                                  | 2, 6a–6d              |
| Direction D shows both themes and a toggle. The exports only switch a CSS class and leave persistence and reset behavior open.                                                                                                                                                         | Use light mode until checkpoint 7a adds both palettes and the system-aware control. **Proposal** for the header control is System, Light and Dark, with System as the default and an explicit choice saved across visits.              | 1a, 7a                |
| The exports use a remote icon font and CDN CSS. They use presentational heading levels and have gaps in focus styles. The exported dark primary hover can combine `#003733` text and `#0F766E` fill (2.41:1). A light teal focus ring on the inverted footer can be 2.35:1.            | Use local styling and non-font icons. Retain the visual hierarchy with a logical heading outline. Pair hover text and fill by contrast and style focus for the actual surface, including the inverted footer.                          | 1a, 2, 4b–4c, 6b, 7a  |
| The mockups cover Home in desktop light, desktop dark and mobile, plus desktop light for Work, detail and About. The other mobile pages and the dark detail exist only as HTML exports. There is no exact breakpoint, dark Work or About design, favicon design or Open Graph artwork. | Adapt missing variants with the shared tokens and the [responsive rules](DESIGN.md#responsive-rules). **Proposals** are a 768px layout breakpoint, a typographic favicon and a lightweight local Open Graph card based on Direction D. | 1a, 2, 5b, 6b, 6e, 7a |
| Stitch supplies an example contact address and placeholders for profiles and the repository. The Work callout assumes a public MIT repository with implemented quality checks.                                                                                                         | Confirm destinations, show working links and keep repository claims aligned with completed work. Link to the repository from Home in checkpoint 5a, then review the Work callout in the template and release.                          | 1a, 5a, 6b, 6e        |

## Full portfolio page and layout requirements

The checkpoints below specify when each requirement applies. Use `/` for Home, `/about` for About & CV, `/work` for the index and `/work/[slug]` for details. Use stable case slugs from the validated content pipeline.

### Shared layout and behavior

- Use the semantic palette, type scale and spacing in [Direction D](DESIGN.md). The light canvas is `#FCFCFD` with teal `#005C55`, and the dark canvas is `#101414` with teal `#80D5CB`. Use the specified system sans-serif stack for text and system monospace for code, tags and metrics. Load zero web fonts.
- Center the shared shell within a 960px default maximum width, with 24px desktop and 16px mobile horizontal padding. Use a `48rem` desktop breakpoint, `rem` font sizes and unitless line heights. Set the base body to 17px with 27px line height on mobile and 18px with 29px line height on desktop. Use the shared heading, prose and metadata sizes in the [typography scale](DESIGN.md#typography). Let action rows wrap at natural widths and keep page-level horizontal scrolling absent on narrow screens. Let wide article code scroll within its own block.
- Use a borderless header with the wordmark linking home. Desktop shows **Work**, **About & CV**, **Contact** and the theme control. Mobile shows **Work**, **About** and the theme control without a drawer. Indicate the active Work or About section and mark exact current-page links programmatically.
- Keep the inverted **Reach out** footer on every page, starting with one contact link in the MVP. For the completed portfolio, include contact, CV, Work, About, LinkedIn and GitHub. Use the 7/5 desktop split for actions and links, then a divider, wordmark and secondary metadata. On mobile, stack the groups, wrap actions and links, omit the divider and secondary metadata, and use the larger closing wordmark. The desktop divider separates the `mikel.dev` wordmark from the secondary line **Frontend Architecture · DevExp · UI**. [Responsive rules](DESIGN.md#responsive-rules)
- Use one descriptive page `h1`, logical subsections, semantic landmarks and native links and buttons. Provide a keyboard-visible skip link, a logical tab order and a visible 2px focus indicator on each interactive element in both themes and the inverted footer. Use the design’s teal hover and border states with readable text, icons and focus on their actual backgrounds. Use a single keyboard stop per linked card.
- Apply `prefers-color-scheme` from the first paint in the default theme, follow changes while in System mode, and make the theme control keyboard operable with a programmatically available label and state. If using the proposed override, verify that it survives navigation and reload and that returning to System follows the OS again. Keep essential page content and navigation available before scripts run.
- Follow Direction D’s 120ms ease-out state changes for color, opacity or transform. Make nonessential transitions effectively instant under `prefers-reduced-motion`. Where the desktop references show copy email, keep a separate mail link, confirm clipboard success with the check icon for 1500ms and announce the result to assistive technology. On failure, give truthful feedback and keep the email selectable. [Component states and reduced-motion behavior](DESIGN.md#component-states--visible-keyboard-focus)

### Home

Lead with Mikel Arnaiz, **Senior Frontend Engineer**, and positioning for TypeScript, React and Next.js work. Surface 10+ years of experience and Spain · Remote near the opening actions. Put **View selected work** first and link it to the featured section. Place **View CV** beside it and link it to the HTML About & CV page. Show contact and copy next to the desktop actions, with contact in the mobile fact strip.

Use the four-column desktop fact strip for Experience, Location, Core stack and Profiles, and a 2×2 mobile strip with contact in the fourth cell. Reflow the strip to a single column below `20rem`. Follow it with a short introduction covering what Mikel builds, one cleared proof point and the roles he wants next. Below the divider, show **Proof of work**, an **All work** link to the index and two case cards. Use equal-height columns on desktop and a single column on mobile. Keep the hero and footer action rows at natural button widths: they sit side by side when there is room and wrap on narrow screens instead of stretching. The hero heading order is the name, then **Senior Frontend Engineer** as the `h1`, then the positioning line.

Use a 34px mobile and 48px desktop hero title and the shared 46rem reading width for its positioning paragraph. Set **How I work** paragraphs to 17px on mobile and 18px on desktop, with a maximum inline size of `min(65ch, 42.5rem)`. Set **Collaboration** prose to 18px on mobile and 20px on desktop, spanning the full content width of the page shell. Apply the remaining heading, label and line-height values from [Home typography](DESIGN.md#home).

### Case-study index

Use the **Proof of work** heading, a short description of what readers will learn and the **Case studies** grid. Reuse the two featured cases and the home card layout. Each card leads with an outcome label, with employer alongside it, then title, a beneficiary-focused summary and role-relevant monospace tags. Qualitative outcomes can occupy the same position as a metric. Align tags along the bottom on desktop and keep the reading order on mobile. Follow the grid with the repository callout linking directly to the portfolio repository when available. Stack the callout content and action on mobile as needed. Desktop cards use 24px padding. Mobile cards use 16px padding with a 16px gap and keep the order outcome, employer, title, summary.

### Case-study detail

Start with **Back to proof of work**, then the employer/role metadata, title and short problem, role and outcome summary. Center the article at 65ch on desktop and use one column within the mobile gutters. Support the case-study content structure with a visually distinct result callout. Render the baseline, measurement scope and evidence source for quantitative outcomes. Support publishable evidence links and supporting material where available, and let long code blocks scroll independently. Use 18px body text with 28px line height on mobile and 20px body text with 32px line height on desktop.

#### Case-study content

Publish two substantial, original professional cases. Each case opens with a concise problem, role and outcome summary and covers these elements in enough detail for a hiring manager to understand the contribution and assess the evidence.

1. **Problem and context.** Explain the business or user need, requirements and constraints.
2. **Success criteria.** Define what improvement would look like and how it would be measured.
3. **Ownership.** Describe what Mikel personally decided, built or verified and what the team contributed.
4. **Approach and tradeoffs.** Explain the technical implementation, a relevant alternative and the consequences of the decision.
5. **Outcome and evidence.** Describe the user or business impact, explain how the result was verified and link to public code or other publishable evidence where available.
6. **Reflection.** Explain what Mikel would revisit and why.

For quantitative claims, identify the baseline, the event or behavior measured, the measurement scope and the evidence source. For example, distinguish time until a page is visible from time until it becomes interactive. Use a specific qualitative result when a figure cannot be verified or published.

Where relevant, use safe original diagrams, demos, links, data-model descriptions or observability details to clarify the work and evidence. If AI assistance materially influenced a case, describe its contribution, a concrete correction Mikel made and how he verified the final work. Apply the brief's evidence and confidentiality requirements to all supporting material.

### About & CV

Lead with name, role and Spain · Remote. Place the email at the top, with copy email on desktop. Use the divided HTML sections **Summary**, **Skills**, **Professional Experience** and **Earlier Experience**. Show employers, roles and verified dates where applicable, with concise achievement bullets and grouped skills. Keep section headings teal and stack everything in reading order on mobile. The HTML career summary is the only CV on the site. The PDF CV carries personal contact details, so Mikel sends it to recruiters directly instead of publishing it. [About & CV typography and spacing](DESIGN.md#about--cv)

Center the About main area within a 49rem shell, including the shared gutters, so all sections and dividers share a maximum content width of 46rem on desktop. Use a 34px mobile and 48px desktop name heading. Set Summary prose to 18px on mobile and 20px on desktop. Set Skills, Experience and Earlier Experience body text to 17px on mobile and 18px on desktop. Apply the remaining [About typography and spacing requirements](DESIGN.md#about--cv).

## Milestones and checkpoints

The order below is the planned roadmap. Each checkpoint is independently reviewable and can be taken out of order when its prerequisites are met. Record changes to priorities and scope in the decisions log. Milestones 4 and 5 use the existing public routes, Home and About, and can be completed while the Work implementation and real cases are being prepared. Extend the checks, metadata and repository documentation as Work and the later interactions become available.

### Milestone 1. Live homepage

#### 1a. Build the static homepage

**Scope.** Scaffold Next.js App Router with strict TypeScript, a pinned compatible Node LTS version, npm, a committed lockfile and ignored generated files. Render the only content route, `/`, to HTML at build time from JSX and local CSS. Use the Direction D light palette, a wordmark-only header and a short intro with Mikel Arnaiz, **Senior Frontend Engineer**, TypeScript, React, Next.js, 10+ years of experience and Spain · Remote. Use one confirmed contact link in the footer. Apply the shared semantic, responsive and keyboard requirements. Add a descriptive title, description and absolute canonical.

**Verification and review.** From a clean checkout, run `npm ci`, type checking and the production build. Confirm `strict: true`, a tracked lockfile and a prerendered `/` in the build output. Check the page and contact link on mobile and desktop, including keyboard focus and content before scripts run. Review the rendered homepage, contact destination and clean build output.

#### 1b. Deploy the homepage

**Prerequisites.** Approved homepage build and access to the repository, the hosting project on Vercel or an equivalent host, and mikel.dev DNS.

**Scope.** Deploy the reviewed build to production and configure the domain and HTTPS.

**Verification and review.** Visit `https://mikel.dev/` and confirm HTTP 200, HTTP-to-HTTPS redirects and redirects from any configured host aliases to the canonical host. Check the live page and contact link on mobile and desktop. Record the deployed commit, URL and any access blockers. Review the live domain before starting checkpoint 2.

### Milestone 2. About and HTML CV

#### 2. Publish About and the HTML CV

**Prerequisites.** Live homepage, Mikel's verified career history and approval of the About copy.

**Scope.** Statically generate `/about` with the About sections defined above. Verify employers, roles, dates and achievements, and align terminology with Home. Add **View CV** on Home and the About navigation link. Give About a unique title, description and canonical. Use the existing contact path.

**Verification and review.** On the live site, open About from Home at mobile and desktop widths, including by keyboard. Confirm the HTML summary is readable, approved and complete, the contact link works, and the page has no PDF download action. Review the live About page and career copy.

### Milestone 3. Code formatting

#### 3. Add Prettier

**Scope.** Install Prettier as a pinned dev dependency with a committed config and ignore file. Keep Prettier's defaults unless a project convention needs a change, and record any override in the decisions log. Add a `format` script that writes changes and a `format:check` script that fails on unformatted files. Format the whole codebase in one dedicated commit that changes nothing else, and list that commit in `.git-blame-ignore-revs` so blame skips it. If ESLint is added later, add `eslint-config-prettier` so the two never conflict.

**Verification and review.** From a clean checkout, run `npm ci`, `npm run format:check`, type checking and the production build, and confirm all pass. Show that a deliberately misformatted file makes `format:check` fail and that `npm run format` fixes it. Confirm the formatting commit changes whitespace and syntax style only and the rendered pages are unchanged. Review the config, scripts and formatting commit.

### Milestone 4. Engineering quality and architecture

#### 4a. Add baseline CI

**Prerequisites.** Milestone 3 and the existing Home and About routes.

**Scope.** Run install, lint, formatting (`npm run format:check`), strict type checking and the production build in GitHub Actions on PRs and `main`. Configure the applicable checks as required on `main` where repository settings permit. Add the content tests in checkpoint 6c.

**Verification and review.** From a clean checkout, verify the checks pass. Confirm the workflow runs on a PR and `main`, and capture evidence that a failing check makes the workflow fail. Review the workflow results and required check settings, and record any GitHub access blocker.

#### 4b. Add lightweight browser, accessibility and link checks

**Prerequisites.** Baseline CI.

**Scope.** Add a small set of Playwright smoke tests for the existing portfolio and integrate automated accessibility and internal link checks in CI. Serve a production build of the app for browser checks and make failures easy to inspect. Require these checks alongside the baseline checks where repository settings permit. Extend this suite for Work in milestone 6 and for both themes and clipboard interactions in milestone 7.

**Verification and review.**

- Exercise Home → About and the contact path at representative mobile and desktop widths. Check that the public build has no PDF download action.
- Check internal links, fragments and linked assets on the public routes. Verify that a broken internal link or missing linked asset fails the check.
- Run an automated accessibility check on Home and About. **Proposal** is axe with selected WCAG AA rules and blocking violations. Check the main journeys by keyboard to supplement the automated checks.

Review the browser results and caught failures. Keep the suite focused on the portfolio's key journeys and reuse it as new routes and interactions are added.

#### 4c. Refactor styles into SCSS modules

**Prerequisites.** The checks in 4a and 4b provide the regression baseline.

**Scope.** Refactor the global SCSS into colocated page and component modules. Give each shared component under `components/` its own directory, with its named `.tsx` and matching `.module.scss` files together. Keep design tokens, resets and base document styles global, and share Sass breakpoints and mixins where useful. Apply the [responsive typography scale](DESIGN.md#typography) and [reading widths](DESIGN.md#spacing--content-widths) to Home and About, maintaining the existing color palette and interactions.

**Verification and review.** Run CI and review Home and About at 320px, 390px, 768px and 1280px, at 200% zoom and in each supported color scheme. Check typography, reading widths, layout, focus, contrast and navigation. Review the style organization and representative screenshots.

#### 4d. Review and optimize performance

**Prerequisites.** Reviewed SCSS refactor and the current production build.

**Scope.** Establish a lightweight performance baseline for Home and About using a production build, Chrome DevTools and Lighthouse as manual diagnostic tools. Confirm static rendering and inspect loading behavior, layout stability, transferred JavaScript and CSS, resource requests, compression and cache headers. Optimize image assets where used. Define the supported browser range, review the JavaScript compilation target and Browserslist against that range, and investigate the origin of any legacy JavaScript and polyfills. Remove unnecessary polyfills through supported build configuration or application changes where justified. Address meaningful performance issues found during the review. Use the existing tools for the review and record the results in the decisions log.

**Verification and review.**

- Record the commit, routes and test conditions, including device and network emulation. Measure lab LCP and CLS, target zero unexpected layout shifts, and record transferred JS/CSS sizes. Check the deployed site's caching and compression.
- Investigate the legacy JavaScript reported by Lighthouse against the generated production bundle. Compare actual transferred JavaScript sizes before and after any optimization under comparable conditions, verify the build and smoke checks, and spot-check the supported browsers. Document the compatibility decision and any framework-imposed polyfills.
- Check available real-user Core Web Vitals through PageSpeed Insights. Distinguish field data from the lab baseline and record when field data is unavailable.

Review the baseline, changes supported by the measurements and any remaining tradeoffs. Repeat the manual review for meaningful changes, such as the selected work release.

### Milestone 5. Credibility and discoverability

#### 5a. Improve repository credibility and documentation

**Prerequisites.** The public repository and reviewed Milestone 4 checks.

**Scope.** Improve the README with clean setup, checks, deployment and key architectural decisions with tradeoffs. Explain why content pages are statically generated, when ISR or SSR would be justified, the SCSS organization and the performance baseline, including how lab measurements differ from field data. Link directly to representative implemented tests, the workflow and the performance evidence. Confirm the MIT license for the code, repository topics and live site link. Add a direct link to the public repository from Home. Update the README and code links for the content pipeline in milestone 6.

**Verification and review.** Clone the public repository without special access and follow the README to install, run, build and test. Open the documentation, test and workflow links, confirm the license and topics, and check the published CI results. Confirm credentials are absent from published files and verify the site and repository link to each other. Check the current contact and profile destinations. Review the public repository and clean-clone results.

#### 5b. Add metadata and improve discoverability

**Scope.** Give the published Home and About pages unique titles and descriptions, absolute canonicals and Open Graph previews. Add a favicon, sitemap and robots.txt. Include the canonical routes intended for indexing in the sitemap. Confirm any pending approval of the About copy before changing its indexing status. Extend page-specific metadata and the sitemap to Work in checkpoint 6e.

**Verification and review.** Check the metadata in the production HTML, open the social preview and favicon assets, and verify sitemap and robots.txt destinations on the live site. Confirm the sitemap lists real, canonical, indexable routes. Review the rendered share previews and indexing decisions.

### Milestone 6. Selected work

#### 6a. Add MDX loading and rendering

**Scope.** Add MDX loading and rendering for local case files, optional YAML frontmatter, deterministic ordering, slug lookup and clearly marked samples kept outside the published collection. Define the source locations. Support free-form MDX drafts while preparing the real cases, including drafts without frontmatter or prescribed headings.

**Verification and review.** Test loading, deterministic order and lookup, valid MDX rendering and malformed input. Verify that a draft with no frontmatter and no prescribed headings can be loaded and statically rendered. Review the loader, rendering and source organization with fictional examples.

#### 6b. Build the Work templates in preview

**Prerequisites.** Reviewed MDX loader, the browser checks and SCSS architecture from milestone 4, and two loadable fictional samples.

**Scope.** Build the Work index, one prerendered detail route per selected slug, and the Home cards and navigation in a local or access-controlled review build. Mark sample copy **Preview content** wherever presented. Include the repository callout and use the SCSS module architecture.

**Verification and review.** Check Home → each sample detail and Home → Work → detail → Work. Verify unknown case URLs return 404. Compare templates with Direction D at mobile and desktop widths such as 390px and 1280px, plus an intermediate width, 320px and zoom. Check reflow, independent code block scrolling and keyboard navigation. Extend the existing browser, accessibility and link checks to cover the preview journeys. Verify the production build excludes review fixtures, routes, metadata, assets and links. Review representative screenshots and route behavior.

#### 6c. Add Zod content validation

**Prerequisites.** Reviewed loading and rendering, and the template fields agreed in 6b.

**Scope.** Use Zod to define normalized unique slugs and template fields including title, employer, role, summary, outcome, beneficiary, tags and metadata description. Require baseline, measurement scope and evidence source for numerical results. Define how the article body supplies the required case sections. Validate the entire published collection at build time and report the input and offending field or duplicate slug. Keep schema validation independent of the MDX loading and rendering API, so drafts can still be developed freely. Add content validation tests to CI and link to the schema and tests in the README.

**Verification and review.** Run loader and schema tests for valid content, deterministic order and lookup, malformed or missing frontmatter, missing fields, invalid or duplicate slugs, and incomplete quantitative evidence in the published collection. Verify that a temporary invalid source makes the production build fail with actionable diagnostics, restore the inputs and rebuild. Review the content contract, validation tests, CI results and build error independently of the template review.

#### 6d. Prepare and approve work cases in a release preview

**Prerequisites.** Reviewed templates, content validation and publishable evidence.

**Scope.** Prepare two finished professional work cases that follow the [case-study content requirements](#case-study-content) and meet the project brief's [evidence and confidentiality requirements](mikel-dev-brief.md#hiring-manager-path). Add them to the access-controlled release preview through the validated content pipeline and prepare the related Home intro and cards.

**Verification and review.** Review both cases against the case-study content requirements. Check all release claims against their clearance and evidence, including claims on Home, About and in proposed metadata. Check each published number for a baseline, measurement scope and evidence source. Confirm that Mikel can explain the implementation, decisions and outcomes in an interview. Obtain approval of both cases and the related Home copy before publication.

#### 6e. Publish selected work

**Prerequisites.** Approved cases and release candidate, existing metadata from 5b, and passing CI checks.

**Scope.** Publish both cases, the approved Home intro and cards. Connect Work and the featured section in navigation and expose confirmed contact, repository and profile destinations. Extend the existing metadata and sitemap for the published Work routes. Extend the automated checks to the published cases and update the repository documentation where needed.

**Verification and review.**

- Run CI against the release build. Verify both case journeys and Home → View CV at mobile and desktop widths, including by keyboard. Confirm unknown case URLs return 404 and the production build excludes preview copy, fictional content and test assets.
- On the live HTTPS site, check Home, About, Work, both details and the metadata assets. Verify contact, profile and repository destinations, the Work repository callout, and any public evidence repositories and their checks.
- Verify that a recruiter can establish role, experience and fit and reach the CV or contact in under a minute, and that a hiring manager can identify ownership, a key tradeoff and the outcome in either case.
- Repeat the manual performance review from 4d for Home and a representative published detail, and record meaningful changes to the baseline.

Review the live cases, Home, navigation, metadata, and green checks. Record any unmet criterion and its blocker.

### Milestone 7. Interaction polish

#### 7a. Add system-aware dark mode

**Prerequisites.** Published portfolio routes and shared styles.

**Scope.** Add both palettes and the system-aware theme control described above. Keep the page content and navigation available before scripts run. Apply the theme consistently to Home, About, Work and case details, including the inverted footer.

**Verification and review.** Check that the OS preference applies from first paint, System mode follows preference changes, and explicit choices survive navigation and reload if using the proposed override. Verify that resetting to System follows the OS again. Check keyboard operation, control state, focus, contrast and reduced motion. Extend the existing accessibility and browser checks to cover both themes across the portfolio. Review the interactions before releasing them.

#### 7b. Add accessible copy-email functionality

**Prerequisites.** Reviewed theme control.

**Scope.** Add desktop copy-email controls and feedback in the locations described above, retaining the separate mail link. Use accessible labels and feedback for clipboard success and failure.

**Verification and review.** Verify clipboard feedback and assistive announcements on success and failure, including the 1500ms success state and selectable email on failure. Check keyboard operation, visible focus, contrast and reduced motion in both themes. Extend the browser smoke checks for the new interaction and confirm the full CI suite passes. Verify the live portfolio after release, including the recruiter and hiring-manager journeys and working contact links. Record any unmet criterion and its blocker before calling the milestone complete.
