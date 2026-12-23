---
name: "mikel.dev — Direction D (System Minimal + High-Contrast Footer)"
description: "Understated, approachable portfolio using native system sans-serif and monospace stacks, generous whitespace, a single teal accent, and a high-contrast inverted footer."
---

## Overview

`mikel.dev` is a fast, understated portfolio for **Mikel Arnaiz** (Senior Frontend Engineer targeting TypeScript, React, and Next.js roles). It pairs a near-white light canvas (`#FCFCFD`) and deep neutral dark canvas (`#101414`) with a single teal accent (`#005C55` light, `#80D5CB` dark), zero web font downloads, and a high-contrast inverted footer.

## Colors

All colors use semantic role tokens defined for both **light** and **dark** themes, meeting WCAG AA+ contrast across text, interactive controls, and inverted footer surfaces.

```yaml
colors:
  light:
    primary: "#005C55"
    on-primary: "#FFFFFF"
    primary-container: "#0F766E"
    on-primary-container: "#A3FAEF"
    secondary: "#466460"
    on-secondary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FCFCFD"
    on-background: "#181C1C"
    surface: "#FCFCFD"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F6F5"
    surface-container: "#ECEFED"
    surface-container-high: "#E5E9E7"
    surface-container-highest: "#E0E3E1"
    on-surface: "#181C1C"
    on-surface-variant: "#3E4947"
    outline: "#6E7977"
    outline-variant: "#BDC9C6"
  dark:
    primary: "#80D5CB"
    on-primary: "#003733"
    primary-container: "#0F766E"
    on-primary-container: "#A3FAEF"
    secondary: "#ACCDC8"
    on-secondary: "#173532"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#101414"
    on-background: "#E0E3E1"
    surface: "#101414"
    surface-container-lowest: "#0B0F0E"
    surface-container-low: "#181C1C"
    surface-container: "#1C2020"
    surface-container-high: "#262B2A"
    surface-container-highest: "#313635"
    on-surface: "#E0E3E1"
    on-surface-variant: "#BDC9C6"
    outline: "#889391"
    outline-variant: "#3E4947"
```

## Typography

Zero web font downloads. Uses the native system sans-serif stack (`system-ui`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `Roboto`, `sans-serif`) for all display, heading, and body roles, and native system monospace (`ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`, `monospace`) for code, stack tags, and tabular metrics.

Metrics below are pixel equivalents at the default browser font size, shown as font size / line height. Use `rem` with unitless line heights and keep the existing `48rem` desktop breakpoint.

### Shared roles

| Role                                     | Mobile  | Desktop | Weight  |
| ---------------------------------------- | ------- | ------- | ------- |
| Page title (`h1`)                        | 34 / 40 | 48 / 56 | 700     |
| Section heading (`h2`), including footer | 26 / 32 | 32 / 40 | 600     |
| Subheading (`h3`)                        | 22 / 28 | 24 / 30 | 600     |
| Introductory and long-form prose         | 18 / 28 | 20 / 32 | 400     |
| Compact lead text                        | 18 / 26 | 20 / 28 | 500–700 |
| Base body                                | 17 / 27 | 18 / 29 | 400     |
| Metadata, navigation, buttons and links  | 15 / 22 | 16 / 24 | 400–500 |
| Small labels and monospace               | 14 / 20 | 14 / 20 | 500     |

### Home

| Role / section               | Mobile  | Desktop | Weight |
| ---------------------------- | ------- | ------- | ------ |
| Hero title (`h1`)            | 34 / 40 | 48 / 56 | 700    |
| Hero name                    | 18 / 26 | 20 / 28 | 500    |
| Hero positioning             | 20 / 28 | 24 / 34 | 400    |
| Section headings (`h2`)      | 26 / 32 | 32 / 40 | 600    |
| Work principle titles (`h3`) | 22 / 28 | 24 / 30 | 600    |
| How I work paragraphs        | 17 / 27 | 18 / 29 | 400    |
| Collaboration paragraph      | 18 / 28 | 20 / 32 | 400    |
| Fact labels                  | 14 / 20 | 14 / 20 | 500    |
| Fact values                  | 17 / 24 | 18 / 26 | 600    |
| Core stack (monospace)       | 14 / 20 | 14 / 20 | 500    |

Use the role as the hero's primary heading, with the positioning paragraph below it. Balance heading, positioning, Collaboration and core stack line breaks. Keep the work principles in two columns on desktop and a single column on mobile. Let the facts grid reflow at narrow widths.

## Spacing & Content Widths

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 24px
content-widths:
  page-max: 960px
  reading-max: 46rem
  article-prose: 65ch
  work-principles-max: 42.5rem
  mobile-padding: 16px
  desktop-padding: 24px
```

- Keep the 60rem shell for Home, navigation and footer. Share a 46rem reading width between Home's hero positioning and About's centered main area. Add the horizontal gutters to the About shell, giving it a 49rem maximum width on desktop. Let its sections and dividers span that content width. Limit work principle paragraphs to `min(65ch, 42.5rem)` and let Collaboration span the Home shell's content area. Align section text to the start of its shell.
- Give continuous prose about 1em between paragraphs. Preserve the 2rem spacing between CV jobs and the existing section dividers. Allow headings to wrap at narrow widths and keep tracking subtle (around `-0.02em` for display headings and `-0.01em` for section headings).
- Review the scale on Home and About at 320px, 390px, 768px and 1280px, at 200% zoom, and with each supported color scheme. Check the facts grid, heading wraps, reading widths, focus and contrast with the existing browser suite.

## About & CV

The page opens with **Mikel Arnaiz** as the display-sized `h1`, **Senior Frontend Engineer** as a bold paragraph, then location and contact links.

| Role / section                      | Mobile  | Desktop | Weight |
| ----------------------------------- | ------- | ------- | ------ |
| Name (`h1`)                         | 34 / 40 | 48 / 56 | 700    |
| Professional role                   | 22 / 28 | 24 / 30 | 700    |
| Location and employment dates       | 15 / 22 | 16 / 24 | 400    |
| Section headings (`h2`)             | 26 / 32 | 32 / 40 | 600    |
| Summary paragraphs                  | 18 / 28 | 20 / 32 | 400    |
| Skills, descriptions, bullets, tech | 17 / 27 | 18 / 29 | 400    |
| Company names (`h3`)                | 22 / 28 | 24 / 30 | 600    |
| Job titles                          | 18 / 26 | 20 / 28 | 700    |
| Early Career entries                | 17 / 27 | 18 / 29 | 400    |

Use teal for section headings and job titles, neutral colors for employer names and metadata, and bold inline labels in the CV sections. Balance heading and job title line breaks and use pretty wrapping for the CV prose.

Keep section headings directly on the page surface. The sections remain single-column inside the centered 49rem main shell, with dividers and prose aligned to the same content width. Leave 32px above each divider, 32px of top padding, and 24px below the heading. Stack skills with a 0.75rem gap, and leave 16px between each job header and its bullet list and 32px between job entries.

## Responsive Rules

- **Navigation**: Desktop displays `mikel.dev` on the left and `Work`, `About & CV`, `Contact`, and the theme toggle on the right inside a borderless header. Mobile compacts to `mikel.dev`, `Work`, `About`, and the theme toggle.
- **Fact strip**: 4-column horizontal definition list on desktop collapses to a 2x2 grid on mobile and a single column below `20rem`.
- **Button rows**: Hero and footer actions use `flex-wrap items-center gap-gutter-sm` on both desktop and mobile so buttons size naturally to their content rather than stretching full-width.
- **Proof of work cards**: Equal-height 2-column grid (`grid-cols-2 items-stretch`) on desktop stacks into a single-column vertical flow on mobile, keeping outcome metric, employer, title, and summary in identical hierarchy.
- **Case study article layout**: Single-column prose (`65ch`) centered within the `960px` container on desktop and full-width with `16px` horizontal padding on mobile. Use the long-form prose scale. Code blocks use `overflow-x-auto`.
- **Inverted footer**: 12-column desktop split (`col-span-7` CTA + `col-span-5` nav) with `mikel.dev` and `Frontend Architecture · DevExp · UI` separated by a divider. On mobile (Option B), the divider and secondary metadata are omitted. Use a 44px closing wordmark at all widths.

## Component States & Visible Keyboard Focus

- **Primary button**: `bg-light-primary` / `text-light-on-primary` (hover: `bg-light-primary-container`).
- **Secondary / Icon button**: `border-light-outline-variant` on `surface-container-lowest` (hover: `border-light-primary`).
- **Interactive card**: `border-light-outline-variant` (hover: `border-light-primary`).
- **Copy email button**: Swaps `content_copy` to `check` for `1500ms` upon clipboard write.
- **Visible keyboard focus**: Every interactive link, button, and card uses `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary` with `rounded-sm` or `rounded`.

## Reduced-Motion Behavior

- Only `color`, `opacity`, and `transform` are transitioned (`120ms ease-out` for `state-change`).
- Respect `@media (prefers-reduced-motion: reduce)` by disabling non-essential transitions and setting `transition-duration: 0.01ms` so state changes remain instant without motion.
