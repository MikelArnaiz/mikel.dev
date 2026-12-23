# mikel.dev

Source for [mikel.dev](https://mikel.dev), the portfolio of Mikel Arnaiz, Senior Frontend Engineer.

The site is statically generated with the Next.js App Router, strict TypeScript and local SCSS. It loads no web fonts and no client-side analytics.

## How this project is run

Work moves through written documents, one reviewable step at a time:

1. **[Brief](docs/mikel-dev-brief.md)**: goals, audiences and launch scope.
2. **[Spec](docs/mikel-dev-spec.md)**: page requirements and milestones, each split into checkpoints with their own scope and verification steps.
3. **[Design system](docs/DESIGN.md)**: Direction D, the design direction I chose from mockups made in Google's Stitch, written up as color, type, spacing, responsive and focus rules.
4. **[Decisions log](docs/decisions.md)**: what each checkpoint implemented, where it adapted the design, scope changes, and the evidence each one was verified with.

I implement each checkpoint with an AI coding agent, then review it against the spec's verification steps before the next checkpoint starts.

## Status

| Milestone                               | Status  |
| --------------------------------------- | ------- |
| 1. Live homepage                        | Done    |
| 2. About and HTML CV                    | Done    |
| 3. Code formatting (Prettier)           | Done    |
| 4. Engineering quality and architecture | Planned |
| 5. Credibility and discoverability      | Planned |
| 6. Selected work                        | Planned |
| 7. Interaction polish                   | Planned |

## Run it locally

Requires Node `24.24.0` (see [`.nvmrc`](.nvmrc)) and npm.

```sh
npm ci
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # prerenders every page
```

## Project structure

- `app/` contains the routes, root layout, global design tokens and base styles in `globals.scss`, and page-specific SCSS modules alongside the pages they style.
- `components/` contains one directory per shared component, with its named `.tsx` file and matching `.module.scss` file side by side (for example, `components/header/header.tsx` and `components/header/header.module.scss`).
- `styles/` contains the shared Sass breakpoints and mixins in `_shared.scss` and reusable page layout classes in `layout.module.scss`.

## Git hooks

[husky](https://typicode.github.io/husky/) installs three hooks when you run `npm install`:

- **[pre-commit](.husky/pre-commit)** runs [lint-staged](https://github.com/lint-staged/lint-staged), which formats the staged files with Prettier.
- **[commit-msg](.husky/commit-msg)** runs [commitlint](https://commitlint.js.org), which rejects messages that don't follow [Conventional Commits](https://www.conventionalcommits.org).
- **[pre-push](.husky/pre-push)** refuses to push commits whose author or committer email isn't my GitHub noreply address, and branches whose name doesn't follow [Conventional Branch](https://conventionalbranch.org), such as `feature/about-page`.

[AGENTS.md](AGENTS.md#git-conventions) spells out the conventions for coding agents.

## License

The code is [MIT](LICENSE). The written content, including the CV and case studies, is © Mikel Arnaiz and not covered by the MIT license.
