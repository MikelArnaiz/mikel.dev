Implement only the checkpoint I name. Run its verification steps, report the evidence and any blockers, then stop for my review before starting the next checkpoint.

# mikel.dev implementation spec

The [project brief](mikel-dev-brief.md) governs launch scope, engineering requirements and milestone order. [Direction D](DESIGN.md), the design system in this repository, governs visual and interaction decisions. Direction D was chosen from design explorations made in Stitch. Those mockups are kept outside this repository, so this spec inlines the layout details they defined. If implementation reveals a needed scope change, raise it for review and update the brief in the same commit as the agreed change.

Use the [portfolio guide](portfolio-guide.md#3-proof-of-work) to select, write and assess work cases. This spec defines the content model, templates and publication checks for the approved cases.

The first release puts the homepage and one contact link on mikel.dev. Later milestones give recruiters a verified HTML career summary, hiring managers two finished professional cases, and engineers a consistently formatted public repository they can run and inspect. Keep the work to the portfolio and its case-study publishing needs. The brief excludes a CMS, database, auth, comments, analytics dashboards, blog features beyond case-study needs, heavy motion libraries and wedding-site content.

## Repository baseline

The local `main` branch has no commits. The working tree contains the brief, the portfolio guide and the Direction D design system. Git has an `origin` for `MikelArnaiz/mikel.dev`. The app scaffold, package manifest and lockfile, code formatting, CI, content pipeline, publishable case-study source, README and license still need to be added. Remote repository visibility, hosting, DNS and profile access are unverified.

## Design gaps and scope conflicts

The Stitch mockups for Direction D differ from the brief in places. This table records each difference and how the implementation resolves it.

| Input finding                                                                                                                                                                                                                                                                          | Implementation decision                                                                                                                                                                                                                | Checkpoints        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| The Work mockup includes a second grid. The brief calls for two finished cases. The mobile home mockup also omits skill tags.                                                                                                                                                          | Publish one grid of two cases and show a few relevant tags on every card at both widths. Additional cases belong to a later iteration.                                                                                                 | 4b, 6b             |
| Stitch uses **View proof of work** and prototype fragment links. The exported brief also uses **résumé** where the current brief uses **CV**.                                                                                                                                          | Add **View CV** when the HTML career summary goes live and **View selected work** when the cases go live. Keep **Proof of work** as the visual section and index heading.                                                              | 2, 6b              |
| The mockups include sample claims and code, placeholder career dates and a PDF action with no file. The detail mockup leaves team ownership, success criteria, baseline, measurement scope and evidence source implicit or absent.                                                     | Verify career and case claims before publication. Label samples in previews. Drop the PDF action: the CV is HTML only (see [About & CV](#about--cv)).                                                                                  | 2, 4a, 4b, 6a      |
| Direction D shows both themes and a toggle. The exports only switch a CSS class and leave persistence and reset behavior open.                                                                                                                                                         | Use light mode for the MVP. Add both palettes and the system-aware control in checkpoint 5b. **Proposal** for the header control is System, Light and Dark, with System as the default and an explicit choice saved across visits.     | 1a, 5b             |
| The exports use a remote icon font and CDN CSS. They use presentational heading levels and have gaps in focus styles. The exported dark primary hover can combine `#003733` text and `#0F766E` fill (2.41:1). A light teal focus ring on the inverted footer can be 2.35:1.            | Use local styling and non-font icons. Retain the visual hierarchy with a logical heading outline. Pair hover text and fill by contrast and style focus for the actual surface, including the inverted footer.                          | 1a, 2, 4b, 5b, 5c  |
| The mockups cover Home in desktop light, desktop dark and mobile, plus desktop light for Work, detail and About. The other mobile pages and the dark detail exist only as HTML exports. There is no exact breakpoint, dark Work or About design, favicon design or Open Graph artwork. | Adapt missing variants with the shared tokens and the [responsive rules](DESIGN.md#responsive-rules). **Proposals** are a 768px layout breakpoint, a typographic favicon and a lightweight local Open Graph card based on Direction D. | 1a, 2, 4b, 5b, 6b  |
| Stitch supplies an example contact address and placeholders for profiles and the repository. The Work callout assumes a public MIT repository with implemented quality checks.                                                                                                         | Confirm destinations, show working links and keep repository claims aligned with completed work. Review placement with the template and verify public access and claims in checkpoints 7a and 7b.                                      | 1a, 4b, 6b, 7a, 7b |

## Full portfolio page and layout requirements

The checkpoints below specify when each requirement applies. Use `/` for Home, `/about` for About & CV, `/work` for the index and `/work/[slug]` for details. Use stable case slugs from the validated content pipeline.

### Shared layout and behavior

- Use the semantic palette, type scale and spacing in [Direction D](DESIGN.md). The light canvas is `#FCFCFD` with teal `#005C55`, and the dark canvas is `#101414` with teal `#80D5CB`. Use the specified system sans-serif stack for text and system monospace for code, tags and metrics. Load zero web fonts.
- Center the shared shell within a 960px maximum width, with 24px desktop and 16px mobile horizontal padding. Use the specified 44px desktop and 30px mobile display sizes. Let action rows wrap at natural widths and keep page-level horizontal scrolling absent on narrow screens. Let wide article code scroll within its own block.
- Use a borderless header with the wordmark linking home. Desktop shows **Work**, **About & CV**, **Contact** and the theme control. Mobile shows **Work**, **About** and the theme control without a drawer. Indicate the active Work or About section and mark exact current-page links programmatically.
- Keep the inverted **Reach out** footer on every page, starting with one contact link in the MVP. For the completed portfolio, include contact, CV, Work, About, LinkedIn and GitHub. Use the 7/5 desktop split for actions and links, then a divider, wordmark and secondary metadata. On mobile, stack the groups, wrap actions and links, omit the divider and secondary metadata, and use the larger closing wordmark. The desktop divider separates the `mikel.dev` wordmark from the secondary line **Frontend Architecture · DevExp · UI**. [Responsive rules](DESIGN.md#responsive-rules)
- Use one descriptive page `h1`, logical subsections, semantic landmarks and native links and buttons. Provide a keyboard-visible skip link, a logical tab order and a visible 2px focus indicator on each interactive element in both themes and the inverted footer. Use the design’s teal hover and border states with readable text, icons and focus on their actual backgrounds. Use a single keyboard stop per linked card.
- Apply `prefers-color-scheme` from the first paint in the default theme, follow changes while in System mode, and make the theme control keyboard operable with a programmatically available label and state. If using the proposed override, verify that it survives navigation and reload and that returning to System follows the OS again. Keep essential page content and navigation available before scripts run.
- Follow Direction D’s 120ms ease-out state changes for color, opacity or transform. Make nonessential transitions effectively instant under `prefers-reduced-motion`. Where the desktop references show copy email, keep a separate mail link, confirm clipboard success with the check icon for 1500ms and announce the result to assistive technology. On failure, give truthful feedback and keep the email selectable. [Component states and reduced-motion behavior](DESIGN.md#component-states--visible-keyboard-focus)

### Home

Lead with Mikel Arnaiz, **Senior Frontend Engineer**, and positioning for TypeScript, React and Next.js work. Surface 10+ years of experience and Spain · Remote near the opening actions. Put **View selected work** first and link it to the featured section. Place **View CV** beside it and link it to the HTML About & CV page. Show contact and copy next to the desktop actions, with contact in the mobile fact strip.

Use the four-column desktop fact strip for Experience, Location, Core stack and Profiles, and a 2×2 mobile strip with contact in the fourth cell. Follow it with a short introduction covering what Mikel builds, one cleared proof point and the roles he wants next. Below the divider, show **Proof of work**, an **All work** link to the index and two case cards. Use equal-height columns on desktop and a single column on mobile. Keep the hero and footer action rows at natural button widths: they sit side by side when there is room and wrap on narrow screens instead of stretching. The hero heading order is the name, then **Senior Frontend Engineer** as the `h1`, then the positioning line.

### Case-study index

Use the **Proof of work** heading, a short description of what readers will learn and the **Case studies** grid. Reuse the two featured cases and the home card layout. Each card leads with an outcome label, with employer alongside it, then title, a beneficiary-focused summary and role-relevant monospace tags. Qualitative outcomes can occupy the same position as a metric. Align tags along the bottom on desktop and keep the reading order on mobile. Follow the grid with the repository callout linking directly to the portfolio repository when available. Stack the callout content and action on mobile as needed. Desktop cards use 24px padding. Mobile cards use 16px padding with a 16px gap and keep the order outcome, employer, title, summary.

### Case-study detail

Start with **Back to proof of work**, then the employer/role metadata, title and short problem, role and outcome summary. Center the article at 65ch on desktop and use one column within the mobile gutters. Support the guide’s case-study structure in the reference sequence of context and problem, contribution, technical approach and tradeoffs, a visually distinct result callout, and reflection. Render the baseline, measurement scope and evidence source for quantitative outcomes. Support publishable evidence links and supporting material where available, and let long code blocks scroll independently. On mobile, use 15px body text for the article prose. [Case-study depth](portfolio-guide.md#4-case-study-depth)

### About & CV

Lead with name, role and Spain · Remote. Place the email at the top, with copy email on desktop. Use the divided HTML sections **Summary**, **Skills**, **Professional Experience** and **Earlier Experience**. Show employers, roles and verified dates where applicable, with concise achievement bullets and grouped skills. Keep section headings teal and stack everything in reading order on mobile. The HTML career summary is the only CV on the site. The PDF CV carries personal contact details, so Mikel sends it to recruiters directly instead of publishing it. [About & CV typography and spacing](DESIGN.md#about--cv)

## Milestones and checkpoints

Review checkpoints in the order listed within each milestone. Checkpoint 3 can start at any time and should land before checkpoint 5a adds the formatting check to CI. Checkpoint 7a requires the published selected work, and 7b follows review of 7a.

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

### Milestone 4. Work pipeline and templates

#### 4a. Build the case content schema and loader

**Scope.** Choose Markdown or MDX and a schema validator. **Proposal** is Markdown with a small frontmatter schema. Define the published source location, deterministic ordering, normalized unique slugs and template fields including title, employer, role, summary, outcome, beneficiary, tags and metadata description. Require baseline, measurement scope and evidence source for numerical results. Define how the article body supplies the required case sections. Validate the entire published collection at build time and report the input and offending field or duplicate slug. Keep clearly marked samples outside the published collection.

**Verification and review.** Run loader and schema tests for valid content, deterministic order and lookup, malformed or missing frontmatter, missing fields, invalid or duplicate slugs, and incomplete quantitative evidence. Verify that a temporary invalid source makes the production build fail with actionable diagnostics, restore the inputs and rebuild. Review the content contract, validation tests and build error before integrating the templates.

#### 4b. Build the Work templates in preview

**Prerequisites.** Reviewed content loader and two schema-valid samples.

**Scope.** Build the Work index, one prerendered detail route per selected slug, and the Home cards and navigation in a local or access-controlled review build. Mark sample copy **Preview content** wherever presented.

**Verification and review.** Check Home → each sample detail and Home → Work → detail → Work. Verify unknown case URLs return 404. Compare templates with Direction D at mobile and desktop widths such as 390px and 1280px, plus an intermediate width, 320px and zoom. Check reflow, independent code block scrolling and keyboard navigation. Verify the production build excludes review fixtures, routes, metadata, assets and links. Save representative screenshots and review the templates and route behavior.

### Milestone 5. Quality gates and interaction polish

#### 5a. Add baseline CI

**Scope.** Run install, lint, formatting (`npm run format:check` from checkpoint 3), strict type checks, schema tests and build validation in GitHub Actions on PRs and `main`.

**Verification and review.** Verify a green workflow on the review commit and capture a controlled failure when a baseline check breaks. Exercise both PR and `main` event paths and record any access blocker. Review the workflow results and failure evidence.

#### 5b. Add the theme control and copy-email feedback

**Scope.** Add both palettes, the system-aware theme control and desktop copy-email feedback described above. Make the interactions available in the portfolio preview for review before releasing them with the selected work.

**Verification and review.** Check that the OS preference applies from first paint, System mode follows preference changes, and explicit choices survive navigation and reload if using the proposed override. Verify that resetting to System follows the OS again. Check keyboard operation, control state, focus and contrast in both themes and on the inverted footer, and reduced motion. Verify clipboard feedback and assistive announcements on success and failure, including the 1500ms success state and selectable email on failure. Review the interactions in preview.

#### 5c. Add browser, accessibility and link checks

**Scope.** Add Playwright smoke tests, automated accessibility and internal link checks in CI. Serve a production build of the app for browser checks and publish their reports. Use the deterministic sample for Work journeys in a review build with production settings. Run public-build checks against the public route set.

**Verification and review.**

- Exercise Home to a case and back to the index and Home to About at mobile and desktop widths. Verify the public build has no PDF download action.
- Crawl internal links, fragments and linked assets. Check real anchor targets and demonstrate that a broken internal link or missing linked asset fails the check.
- Run automated accessibility checks on Home, Work, a detail and About in light and dark. **Proposal** is axe with selected WCAG AA rules and blocking violations.

Review the browser reports, accessibility findings and caught link failure.

#### 5d. Add Lighthouse budgets and require the checks

**Scope.** Run Lighthouse on a production build of Home and a representative detail using the deterministic review sample while publication is pending. Publish the Lighthouse reports and set required GitHub checks before publishing selected work.

**Verification and review.** Record routes, runner and emulation settings. **Proposal** is a consistent mobile lab profile with three runs per URL and median LCP ≤ 2,500 ms and CLS ≤ 0.05, with CLS 0 as the layout target. Inspect any observed shifts, prove a threshold violation fails the check and record the results as lab measurements. Real-user Core Web Vitals require field data. Verify the full workflow is green on the review commit and that the required GitHub checks are active. Record any access blocker. Review the budgets, failure evidence and check settings.

### Milestone 6. Publish selected work

#### 6a. Provide and approve work cases in a release preview

**Prerequisites.** Approved quality gates and publishable evidence.

**Scope.** Provide two finished work cases that follow the portfolio guide’s proof-of-work and case-study depth criteria and meet the project brief’s evidence and confidentiality requirements. Add them to the release preview through the validated content pipeline and prepare the related Home intro and cards. [Portfolio guide](portfolio-guide.md#3-proof-of-work) · [Evidence and confidentiality](mikel-dev-brief.md#hiring-manager-path)

**Verification and review.** In an access-controlled release preview, review both cases against the portfolio guide. Check all release claims against their clearance and evidence, including claims on Home, About and in proposed metadata. Check each published number for a baseline, measurement scope and evidence source. Obtain approval of both cases and the related Home copy before publication.

#### 6b. Publish the cases, navigation and metadata

**Prerequisites.** Reviewed cases and release candidate.

**Scope.** Publish both cases, the approved Home intro and cards, and the reviewed theme and clipboard interactions. Connect Work and the featured section in navigation and expose confirmed contact and profile destinations. Add unique metadata and absolute canonicals, Open Graph previews, a favicon, sitemap and robots.txt. Include real canonical release routes in the sitemap.

**Verification and review.** Run CI against the release build, including Lighthouse on a published detail and the **Home → View CV** journey. Check the live Home, About, Work, both details and the metadata assets. Verify both case journeys at mobile and desktop sizes and by keyboard. Confirm the production build excludes preview copy, fictional content and test assets. Review the live cases, Home, navigation and metadata.

### Milestone 7. Public repository and profile rollout

#### 7a. Publish the repository

**Prerequisites.** Live cases, and access to the GitHub repository and hosting project.

**Scope.** Publish the repository with an MIT license, relevant topics and a live site link. Write the README with clean setup, checks, deployment and key decisions with tradeoffs. Explain why content pages are statically generated, when ISR or SSR would be justified, and how Lighthouse budgets differ from field data. Link directly to the implemented schema, representative tests and workflow. Link from Work to the public repository.

**Verification and review.** Clone the public repository without special access and follow the README to install, run, build and test. Open the schema, test and workflow links, confirm the MIT license and topics, and check the published CI results. Confirm credentials are absent from published files and any public evidence repository is fit to share with green published checks. Verify the Work callout and the repository's link to the live site. Review the public repository and clean-clone results.

#### 7b. Update profiles and verify the full portfolio

**Prerequisites.** Reviewed public repository and Mikel's access to edit his LinkedIn and GitHub profiles.

**Scope.** Update LinkedIn and GitHub to link to mikel.dev and pin the repository on GitHub.

**Verification and final review.**

- On the live HTTPS site, verify the full navigation, metadata assets, and contact, profile and repository destinations. Repeat the full CI suite if the release candidate changes.
- On mobile and desktop, check that a recruiter can establish role, experience and fit and reach the CV or contact in under a minute. Verify that a hiring manager can open either case from Home and identify ownership, a key tradeoff and the outcome. Repeat those navigation paths with a keyboard.
- Confirm GitHub pins the repository, and GitHub, LinkedIn and the CV PDF that Mikel sends to recruiters link to mikel.dev. Record which account changes Mikel performed and any that remain blocked.

Review the live site, both cases, the public repository and green checks, and the outbound and inbound profile links. Record any unmet criterion and its blocker before calling the milestone complete.
