# mikel.dev — project brief

## Goal

Rebuild mikel.dev as my professional portfolio and put it back online. I’m targeting Senior Frontend Engineer and frontend-focused Full-Stack roles where I can work with TypeScript, React and Next.js.

- **Recruiters, 30 seconds.** Understand my role, stack, 10+ years of experience, Spain location and remote preference. Find my CV, LinkedIn and a way to contact me.
- **Hiring managers, 2–5 minutes.** Browse selected work, see the impact and understand what I owned, how I made a decision and how I verified the result.
- **Engineers reviewing the repository, 10+ minutes.** Run it locally and trace the site’s engineering decisions to code, tests and CI.

The [implementation spec](mikel-dev-spec.md) defines the page requirements, checkpoints and acceptance criteria for this scope.

## Iteration 1 — must haves

Put mikel.dev online first with a static homepage, then build out the completed portfolio in reviewable releases.

### Recruiter path

- **Home.** Put my positioning, core stack, experience and location in the opening section. Make **View selected work** and **View CV** easy to find on mobile and desktop. Include a short intro covering what I build, a proof point and what I want next.
- **About and CV.** Provide a scannable HTML career summary with roles, employers and selected achievements. The site doesn't host a PDF CV: the PDF carries personal contact details, so I send it to recruiters directly. Use consistent role and skills language across the site, CV, LinkedIn and GitHub.
- **Navigation and contact.** Keep Work and About/CV easy to reach. Make contact, LinkedIn and GitHub available from every page. Link directly to this portfolio’s repository from Home and Work and to the live site from the repository.

### Hiring-manager path

- **Selected work.** Publish a work index and two substantial professional case studies in the selected work release. Feature both on the homepage. Each summary leads with the outcome, explains who benefited and uses a few role-relevant skill tags. Keep the work list limited to finished pieces.
- **Case study structure.** Show engineering ownership, decisions, tradeoffs, outcomes and supporting evidence. Follow the [case-study content requirements](mikel-dev-spec.md#case-study-content) for both cases.
- **Evidence and confidentiality.** Use public links or safe, original supporting material where available. For employer work, publish only figures already on my CV or LinkedIn that I can verify. Keep internal code, screenshots of internal tools, confidential figures and colleagues’ names out of the site. Describe qualitative outcomes when a figure cannot be published. The portfolio repo gives reviewers public code they can inspect alongside the employer cases.

Suggested launch pair, subject to evidence clearance:

1. **Fever — iOS webview booking readiness.** Explain how the web-to-app readiness signal made booking pages appear about two seconds sooner and what was measured.
2. **Catawiki — category and search SSR migration.** Explain why those pages moved to Next.js server-side rendering, the tradeoffs and the verified outcome.

Other candidates are tracing Next.js hydration errors with Sentry and evaluating SaaS versus self-hosting, and investigating Turborepo and adopting Turbopack with a 53% faster Docker build step. Either can replace the SSR case if it has clearer publishable evidence.

### Portfolio repository and launch quality

- **Architecture.** Next.js App Router, statically generated content, strict TypeScript, shared design tokens, colocated SCSS modules and MDX with validation for published cases.
- **Quality.** Use responsive, accessible interfaces, reproducible builds and lightweight automated checks. Review performance manually, document browser compatibility and meaningful optimizations, and keep the site lightweight.
- **Discoverability.** Serve the portfolio over HTTPS with descriptive page metadata, social previews and indexing assets.
- **Repository.** Keep the code public under the MIT license. Give reviewers a concise introduction, a way to run the site locally, and direct links to the implementation, quality checks and documented decisions.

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

## Iteration 1 definition of done

- On mobile or desktop, a recruiter can establish my role, experience and fit, then open my CV or contact me, in under a minute.
- A hiring manager can reach either case from home and identify what I owned, a key tradeoff and the outcome. Both cases are safe to publish and all figures are verified.
- A reviewer can clone the public repo, follow the README to run it and locate the schema, tests and CI. Required checks are green.
- mikel.dev serves the static portfolio over HTTPS. Navigation, repository, contact and outgoing profile links work. Any public repo used as evidence is fit to share and its published checks are green. The manual performance review and its findings are documented, and the theme and clipboard interactions work across the site.
