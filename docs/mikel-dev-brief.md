# mikel.dev — project brief

## Goal

Rebuild mikel.dev as my professional portfolio and put it back online. I’m targeting Senior Frontend Engineer and frontend-focused Full-Stack roles where I can work with TypeScript, React and Next.js.

- **Recruiters, 30 seconds.** Understand my role, stack, 10+ years of experience, Spain location and remote preference. Find my CV, LinkedIn and a way to contact me.
- **Hiring managers, 2–5 minutes.** Browse selected work, see the impact and understand what I owned, how I made a decision and how I verified the result.
- **Engineers reviewing the repository, 10+ minutes.** Run it locally and trace the site’s engineering decisions to code, tests and CI.

The [portfolio guide](portfolio-guide.md) explains how to assess the site and which criteria to prioritize for launch and later phases.

## Iteration 1 — must haves

Put mikel.dev online first with a static homepage. The requirements below describe the completed portfolio. The implementation milestones specify when each part ships.

### Recruiter path

- **Home.** Put my positioning, core stack, experience and location in the opening section. Make **View selected work** and **View CV** easy to find on mobile and desktop. Include a short intro covering what I build, a proof point and what I want next.
- **About and CV.** Provide a scannable HTML career summary with roles, employers and selected achievements. The site doesn't host a PDF CV: the PDF carries personal contact details, so I send it to recruiters directly. Use consistent role and skills language across the site, CV, LinkedIn and GitHub.
- **Navigation and contact.** Keep Work and About/CV easy to reach. Make contact, LinkedIn and GitHub available from every page. Link directly to this portfolio’s repository from the site and to the live site from the repository. Add mikel.dev to LinkedIn, GitHub and the CV, and pin the portfolio repository on GitHub.

### Hiring-manager path

- **Selected work.** Publish a work index and two substantial professional case studies in the selected work release. Feature both on the homepage. Each summary leads with the outcome, explains who benefited and uses a few role-relevant skill tags. Keep the work list limited to finished pieces.
- **Case study structure.** Open with a short summary of the problem, my role and the outcome. Cover business context and constraints, my contribution and the team’s, success criteria, the technical approach, a decision with an alternative and its tradeoff, how the outcome was verified, and what I would change. State the baseline, measurement scope and evidence source when publishing a number.
- **Evidence and confidentiality.** Use public links or safe, original supporting material where available. For employer work, publish only figures already on my CV or LinkedIn that I can verify. Keep internal code, screenshots of internal tools, confidential figures and colleagues’ names out of the site. Describe qualitative outcomes when a figure cannot be published. The portfolio repo gives reviewers public code they can inspect alongside the employer cases.

Suggested launch pair, subject to evidence clearance:

1. **Fever — iOS webview booking readiness.** Explain how the web-to-app readiness signal made booking pages appear about two seconds sooner and what was measured.
2. **Catawiki — category and search SSR migration.** Explain why those pages moved to Next.js server-side rendering, the tradeoffs and the verified outcome.

Other candidates are tracing Next.js hydration errors with Sentry and evaluating SaaS versus self-hosting, and investigating Turborepo and adopting Turbopack with a 53% faster Docker build step. Either can replace the SSR case if it has clearer publishable evidence.

### Portfolio repository and launch quality

| Requirement              | Launch standard                                                                                                                                                                                                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stack and rendering      | Next.js App Router with strict TypeScript. Statically generate all content pages. Document the rationale and when ISR or SSR would be justified.                                                                                                                                                      |
| Content pipeline         | Markdown or MDX with schema-validated frontmatter. Invalid content fails the build.                                                                                                                                                                                                                   |
| Accessibility and layout | Semantic HTML, keyboard navigation, visible focus, sufficient contrast, responsive layouts and reduced-motion support for any motion. Run automated accessibility checks in CI and check the full portfolio journeys by keyboard before the selected work release.                                                |
| Performance              | Optimize images and self-host fonts where used. Set blocking Lighthouse budgets in CI on the home page and a representative case study, including lab checks for LCP and CLS. Target no layout shift on these pages. Document the budgets and distinguish lab results from real-user Core Web Vitals. |
| Testing and CI           | Commit the lockfile. Run lint, type checks, content loader/schema unit tests, Playwright smoke tests, internal link checks, accessibility checks and Lighthouse in GitHub Actions on PRs and main. Check formatting with Prettier. Exercise the path from home to a case study and the HTML CV.                                        |
| Metadata and hosting     | Give pages unique titles and descriptions, canonical URLs and Open Graph previews. Add a favicon, sitemap and robots.txt. Deploy at mikel.dev over HTTPS on Vercel or an equivalent host.                                                                                                             |
| Repository review        | Publish the repository with an MIT license, relevant topics and a README that covers setup, tests, deploy flow and key decisions with tradeoffs. Link directly to the content schema, representative tests and workflow. Keep credentials out of the repo.                                            |

## Iteration 2 — nice to have for stronger evidence

- Publish a third or fourth case study once the evidence is ready. Consider the portfolio itself as a short case study that links to its implementation and quality checks.
- Add a diagram, a safe demo or a short walkthrough where it clarifies a specific case. For the Fever case, a redrawn webview readiness sequence could make the technical decision easier to grasp.
- Move substantial architectural decisions into short records if the README becomes crowded. Add a lightweight **How I Build** page only if it can link to concrete examples of performance, accessibility, testing or review decisions.
- Add permissioned testimonials, relevant talks, public contributions or review examples when they support the roles I’m pursuing.
- Add convenience and polish where useful, such as a shareable recruiter or referral summary. Recheck links and profile alignment periodically.

## Iteration 3 — optional distribution and expansion

- Add role-specific pages or CV variants if Senior Frontend and frontend-focused Full-Stack applications need genuinely different evidence.
- Add technical writing, videos or a changelog once there is enough material to keep them useful. Consider structured Person metadata if it aids distribution.
- Document AI collaboration where it materially influenced a case. Expand to model evaluation or data-handling evidence only for relevant work I can defend.

## Non-goals

- No CMS, database, auth, comments or analytics dashboards.
- No blog engine features beyond what case studies need.
- No heavy animation libraries; motion only where it helps and respecting reduced-motion.
- No copying of my other NextJS site with MDX archived repository; reuse only the technical approach for Markdown pages.

## Iteration 1 implementation milestones

Implement only the named checkpoint and stop for review after running its verification steps. The [implementation spec](mikel-dev-spec.md#milestones-and-checkpoints) defines the acceptance checks. Update this brief in the same commit when implementation reveals an agreed scope change. Checkpoint 3 starts after checkpoint 2 when Mikel supplies the approved PDF. Checkpoints 4a through 6b can proceed while he prepares it. Checkpoint 7a requires the live cases and PDF.

1. **Live homepage**
   - **1a. Build the static homepage.** Statically generate `/` with the Next.js App Router, strict TypeScript, the wordmark, positioning and one confirmed contact link. Verify a clean build.
   - **1b. Deploy the homepage.** Verify the live page, canonical HTTPS domain and redirects.
2. **About and HTML CV**
   - **2. Publish About and the HTML CV.** Publish the verified career summary at `/about` and check the journey from Home.
3. **Code formatting**
   - **3. Add Prettier.** Install Prettier with `format` and `format:check` scripts, and format the codebase in one dedicated commit.
4. **Work pipeline and templates**
   - **4a. Build the case content schema and loader.** Verify deterministic loading and build-time validation failures.
   - **4b. Build the Work templates in preview.** Verify the static index and case pages in an access-controlled or local build, and confirm samples stay out of production.
5. **Quality gates and interaction polish**
   - **5a. Add baseline CI.** Verify the install, lint, formatting, type, schema and build checks on PRs and `main`.
   - **5b. Add the theme control and copy-email feedback.** Verify system-aware dark mode and clipboard behavior in preview.
   - **5c. Add browser, accessibility and link checks.** Verify the preview journeys, accessibility and internal links in CI.
   - **5d. Add Lighthouse budgets and require the checks.** Prove the budgets block regressions and verify required GitHub checks are active.
6. **Publish selected work**
   - **6a. Approve both cases in a release preview.** Review evidence and clearance before publication.
   - **6b. Publish the cases, navigation and metadata.** Feature both cases on Home and verify the release, share previews, sitemap and robots.txt.
7. **Public repository and profile rollout**
   - **7a. Publish the repository.** Add the README, license and repository topics, then verify a clean public clone and the link from Work.
   - **7b. Update profiles and verify the full portfolio.** Update LinkedIn and GitHub, pin the repository, and verify the full journeys and the published CV's link to mikel.dev.

## Iteration 1 definition of done

- On mobile or desktop, a recruiter can establish my role, experience and fit, then open my CV or contact me, in under a minute.
- A hiring manager can reach either case from home and identify what I owned, a key tradeoff and the outcome. Both cases are safe to publish and all figures are verified.
- A reviewer can clone the public repo, follow the README to run it and locate the schema, tests and CI. Required checks are green.
- mikel.dev serves the static portfolio over HTTPS. Navigation, repository and contact links work. Any public repo used as evidence is fit to share and its published checks are green. The repo is pinned, and GitHub, LinkedIn and the CV link to the live site.
