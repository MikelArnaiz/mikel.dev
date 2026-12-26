# mikel.dev

[![CI](https://github.com/MikelArnaiz/mikel.dev/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/MikelArnaiz/mikel.dev/actions/workflows/ci.yml)

The portfolio of Mikel Arnaiz, Senior Frontend Engineer.

[Visit mikel.dev](https://mikel.dev) · [About & CV](https://mikel.dev/about)

Built with Next.js, React, strict TypeScript and SCSS. Pages are prerendered at build time. The site uses system fonts and loads no client-side analytics.

## Engineering quality

- [Continuous integration](.github/workflows/ci.yml) runs ESLint, Prettier, type checking, production builds and browser tests on pull requests and `main`.
- [Browser tests](tests/browser) cover navigation, keyboard focus, internal links, responsive layout and accessibility. See the [review evidence](docs/decisions.md#5a-verification) for additional manual checks.
- [Git conventions](AGENTS.md#git-conventions) are enforced through version-controlled hooks for formatting, commit messages and branch names.

## How I work

I use a spec-driven workflow with AI coding agents, reviewing changes against written acceptance criteria and recording the verification evidence.

- [Project brief](docs/mikel-dev-brief.md) — Goals, audiences and scope.
- [Implementation spec](docs/mikel-dev-spec.md) — Requirements and acceptance criteria.
- [Design system](docs/DESIGN.md) — Typography, color, layout and interaction rules.
- [Decisions log](docs/decisions.md) — Implementation decisions and review evidence.

## Local development

Use Node `24.24.0` as specified in [`.nvmrc`](.nvmrc).

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- [`app/`](app) — Routes, page styles and global design tokens.
- [`components/`](components) — Shared UI with colocated SCSS modules.
- [`styles/`](styles) — Shared layout, Sass breakpoints and mixins.

## License

Source code is licensed under [MIT](LICENSE). Written content, including the CV and case studies, is © Mikel Arnaiz. All rights reserved.
