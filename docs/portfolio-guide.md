# Software engineering portfolio assessment

## What a professional portfolio is

A professional portfolio is a public profile that explains what an engineer does, shows evidence of completed work and gives readers a way to follow up. Its core parts are a homepage, a selected-work index with case studies, an HTML career summary, and a public repository for the portfolio itself. Links to professional profiles help readers verify information and find the portfolio again.

A strong portfolio gives each reader a clear path.

| Reader                | What a good portfolio lets them do                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Recruiter or referrer | Identify the target roles, core skills, relevant experience and work preferences. Find the CV and a contact route in under a minute.             |
| Hiring manager        | Choose a case study by outcome, tell what the engineer owned and follow the evidence behind the result.                                          |
| Engineering reviewer  | Find the public portfolio repository, run it from a clean checkout and trace technical decisions to code, tests and continuous integration (CI). |

## How to assess a portfolio

Review the published site on desktop and mobile, including a keyboard-only pass. Start each reader journey on the homepage. Verify claims against their supporting evidence and run the repository setup from a clean checkout.

For each launch criterion, record **Meets**, **Needs work** or **Unverified**, along with the page, file or test result that supports the assessment. Mark a conditional criterion **Not applicable** when the relevant feature or evidence is absent. Address gaps in the launch criteria first. Phase 2 deepens the evidence and makes it easier to share. Phase 3 expands distribution or adds material once there is enough to support it.

## 1. First impression

**Launch criteria.** The opening view has a prominent headline, a specific professional proposition, the target roles, the core stack or skills and one verified proof point. Make **View selected work** and **View CV** easy to find in the opening view. Use short navigation suited to the published content, make contact reachable from every page and serve the site on a custom HTTPS domain.

**What to check.** The headline and actions are easy to distinguish on desktop and mobile. Project rows or cards consistently distinguish the outcome, context and links. On narrow screens the layout stacks in a readable order, and keyboard focus is visible on each interactive element.

**Later improvements.** Add a portrait, a compact row of verified proof points or more navigation where it helps the reader. In phase 3, consider navigation tailored to distinct roles once those roles have enough supporting evidence.

## 2. Hiring and referral paths

**Launch criteria.** Put recruiter essentials on Home and About & CV, including target roles, core skills, relevant experience, location and remote preference. Offer one scannable HTML career summary with roles and achievements. Keep a working contact route available on every case page through the shared layout.

**Later improvements.** In phase 2, add a shareable recruiter page or referral kit if it saves time. A referral kit can gather target roles, a short summary, selected proof, the CV and contact in one link. Add a case-page contact banner if the shared contact link is hard to find. In phase 3, add role-specific landing pages and matching CV variants if distinct hiring tracks benefit from different evidence.

## 3. Proof of work

**Launch criteria.** Start with two substantial, finished and original case studies. Feature both on the homepage and provide a work index. Use concise titles and consistent cards. Lead with what changed, explain who benefited and how, and identify the skills relevant to the target roles. Link to public project code wherever available and give reviewers a direct link to the public portfolio repository.

**What to check.** A reviewer can identify the result before opening a case and can find evidence that fits the claim. Use public links or safe original supporting material, such as a redrawn diagram, when employer or client material is confidential.

**Phase 2.** Add a safe demo or video and a compact summary of verified engineering evidence where they help readers inspect the work.

## 4. Case-study depth

**Launch criteria.** Each case opens with a concise problem, role and outcome summary. It then gives the reader enough detail to understand and question the work.

1. **Problem and context.** Explain the business or user need, the requirements and the constraints.
2. **Success criteria.** Define what improvement would look like and how it would be measured.
3. **Ownership.** Describe what the engineer personally decided, built or verified and what the team contributed.
4. **Approach and tradeoffs.** Explain the architecture or implementation, a relevant alternative and the consequences of the decision.
5. **Outcome and evidence.** Describe user or business impact, explain how the result was verified and link to public code or other publishable evidence where available.
6. **Reflection.** Say what the engineer would revisit and why.

For a numerical claim, identify the baseline, the event or behavior measured, the scope and the evidence source. For example, a performance case should specify whether it measured when the page became visible or when a user could interact with it. A rendering migration should explain why server-side rendering fit the affected pages, what alternative was considered and how the outcome was verified. Use a specific qualitative result when a number cannot be verified or published.

**Later improvements.** In phase 2, add a short interview walkthrough, focused demo, architecture diagram or links to longer decision records and writing when they clarify the case. In phase 3, consider an on-camera discussion for a deeper walkthrough.

**Conditional criteria.** Include a schema or data-model view when the design depends on it. Discuss observability when it helps explain how a result was verified.

## 5. Engineering judgment and AI fluency

**Launch criteria.** The README and case studies make engineering decisions and ownership legible. The engineer can explain the implementation and defend the reported outcomes.

**Phase 2.** Add an engineering process page when it can link to inspectable examples of decisions about frontend implementation, performance, accessibility or testing. A decision index can make alternatives, tradeoffs and consequences easier to browse.

**Conditional criteria.** When AI assistance materially influenced a case, describe its contribution, give a concrete correction the engineer made and explain how the final work was verified. Include a case about a large language model (LLM) or another model-backed feature when it supports the hiring goals. Document the evaluation method and results, cost, latency, fallback behavior, limitations and data handling. Version prompts and models, provide reproducible evaluations where possible and link to examples and evaluation evidence. Where the product exposes a model, include relevant model metrics, validation and safety checks.

## 6. Technical credibility

**Launch criteria.**

- Keep the build simple and make setup reproducible. Choose a stack suited to the target work. A static site can use shared HTML templates with a dependency-free Python build. A portfolio demonstrating Next.js and TypeScript can use static generation and strict TypeScript. Document the rendering tradeoff and the conditions that would justify a different approach.
- Publish the portfolio repository with a README covering installation, local development, tests, build and deployment. Explain major decisions and link directly to the validation code, representative tests and workflow.
- Use strict type checking where supported, lint the code and commit a dependency lockfile when the project uses a package manager. Keep credentials out of the repository.
- Validate published content and metadata at build time. Check for missing required fields, unfinished placeholders, broken internal links and missing anchors. Validate any JSON-LD the site emits.
- Keep tests passing, including browser coverage for the paths from Home to selected work and the CV. Run the build and quality checks on pull requests and the main branch using versioned CI workflows. Document how the approved main-branch build reaches production. GitHub Actions and GitHub Pages are one option for a static deployment.
- Check responsive layouts, semantic HTML, keyboard access, visible focus and contrast. Include automated accessibility checks in CI.
- Record relevant frontend performance metrics and enforce budgets. For example, measure Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS) on Home and a representative case study. Document the thresholds and identify whether results come from a lab run or real users.

**Phase 2.** Add a repository architecture diagram, standalone decision records or documentation on how changes move between environments if reviewers need that detail.

**Conditional criteria.** Describe logging and authentication when relevant to the system being showcased.

## 7. Authority and social proof

**Launch criteria.** The two substantial case studies establish technical depth through clear decisions, ownership and results.

**Later improvements.** In phase 2, add relevant talks, press, testimonials, open-source contributions and public code reviews when they give attributable evidence of the skills in question. In phase 3, publish technical writing as material accumulates and cross-link related articles and case studies.

## 8. Search and AI visibility

**Launch criteria.** Render key facts as readable static text. Use consistent names, role descriptions and skills across public profiles. State location and remote preference. Give every case a specific, supportable result. Use a number when it is verified and publishable.

**Phase 3.** Consider a policy for AI-specific crawlers once ordinary indexing and readable page content are in place.

## 9. Discoverability and distribution

**Launch criteria.** Give pages distinct titles and descriptions, canonical URLs and social previews. Include a sitemap, `robots.txt` and a favicon. Use consistent skills language. Add the site link to LinkedIn, GitHub and the CV. Link the site and portfolio repository to each other, and pin the repository on GitHub.

**Phase 3.** Consider `Person` structured data, an experiment with `llms.txt` and a pinned LinkedIn launch post or ongoing promotion when there is a material update to share.

## 10. Maintenance

**Launch criteria.** Verify every page, link and demo on the published site. Check internal links and anchors in CI, keep the portfolio’s checks green and verify that public repositories featured as evidence are accessible and their published checks pass.

**Later improvements.** In phase 2, periodically recheck external links, demos, the CV, published metrics and positioning, especially before applications. In phase 3, share substantive updates when warranted and add a changelog once there are enough updates to justify it.

## Release checks

1. **Evidence and implementation.** Each case offers evidence appropriate to the work and confidentiality constraints. The public portfolio repository contains working code, tests and deployment notes. Add demos, diagrams, observability or AI notes where they answer a specific question.
2. **Role and CV.** The target roles are clear and the CV is available in HTML. Separate role pages and CV variants serve distinct hiring tracks where useful.
3. **Time to contact.** A recruiter or referrer can identify the target roles and reach the CV and contact route in under a minute on mobile or desktop.
4. **Publication readiness.** Every linked page and showcased case is ready to read. Live routes, anchors, contact links, public repositories, the CV and any demos work.
5. **Interview readiness.** The engineer can explain the shipped code, claimed outcomes and decisions, including AI-assisted changes.
