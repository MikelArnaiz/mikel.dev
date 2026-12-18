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

- **Hero hierarchy**: Author name (`H2`, `title-lg`, medium weight, neutral `on-surface`), Role (`H1`, `display-lg`, bold), Positioning (`H3`, `headline-md`, regular weight, `on-surface-variant`).

```yaml
typography:
  display-lg:
    fontFamily: "system-ui"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "system-ui"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "system-ui"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "system-ui"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "system-ui"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "system-ui"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "system-ui"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "system-ui"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "system-ui"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "system-ui"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "ui-monospace"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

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
  article-prose: 65ch
  mobile-padding: 16px
  desktop-padding: 24px
```

## About & CV

The page opens with **Mikel Arnaiz** as the display-sized `h1`, **Senior Frontend Engineer** as a bold paragraph at the responsive `h2` size, and the existing positioning line as an `h3`. The email action sits below the positioning line.

| Element                                                            | Desktop     | Mobile      | Weight and color                                            |
| ------------------------------------------------------------------ | ----------- | ----------- | ----------------------------------------------------------- |
| Body copy in Summary, Skills, experience bullets, and Early Career | 16px (1rem) | 16px (1rem) | Regular with a 1.625 line-height (`leading-relaxed`)        |
| Section headings                                                   | 28px        | 22px        | 600, primary green (`#005C55` light, `#80D5CB` dark)        |
| Company names (`h3`)                                               | 24px        | 22px        | 600, tight tracking, `on-surface`                           |
| Job titles                                                         | 20px        | 18px        | 700, primary green (`#005C55` light, `#80D5CB` dark)        |
| Employment dates                                                   | 17px        | 16px        | 400, `on-surface-variant` (`#3E4947` light, `#BDC9C6` dark) |

Use the system UI sans-serif stack throughout, including dates, with zero web font downloads. Section headings sit directly on the page surface without pill backgrounds. Section headings and job titles meet WCAG AAA text contrast in both color schemes.

Summary, Skills, Experience, and Early Career each span the full width inside the 960px page container and remain single-column at every viewport. Leave 32px above each divider, 32px of top padding from the divider to its heading, and 24px below the heading. Stack the existing skill items in a definition list with a 0.75rem gap between entries, each starting with a bold label that ends in a full stop. Stack the company name, job title, and dates above the job bullets, with 16px between the job header and its bullet list and 32px between job entries.

## Responsive Rules

- **Navigation**: Desktop displays `mikel.dev` on the left and `Work`, `About & CV`, `Contact`, and the theme toggle on the right inside a borderless header. Mobile compacts to `mikel.dev`, `Work`, `About`, and the theme toggle.
- **Fact strip**: 4-column horizontal definition list on desktop (`grid-cols-4`) collapses to a 2x2 grid (`grid-cols-2`) on mobile.
- **Button rows**: Hero and footer actions use `flex-wrap items-center gap-gutter-sm` on both desktop and mobile so buttons size naturally to their content rather than stretching full-width.
- **Proof of work cards**: Equal-height 2-column grid (`grid-cols-2 items-stretch`) on desktop stacks into a single-column vertical flow on mobile, keeping outcome metric, employer, title, and summary in identical hierarchy.
- **Case study article layout**: Single-column `max-w-prose` (`65ch`) centered within the `960px` container on desktop; full-width with `16px` horizontal padding on mobile. Code blocks use `overflow-x-auto`.
- **Inverted footer**: 12-column desktop split (`col-span-7` CTA + `col-span-5` nav) with `mikel.dev` and `Frontend Architecture · DevExp · UI` separated by a divider. On mobile (Option B), the divider and secondary metadata are omitted and `mikel.dev` scales to `display-lg` as a clean closing wordmark.

## Component States & Visible Keyboard Focus

- **Primary button**: `bg-light-primary` / `text-light-on-primary` (hover: `bg-light-primary-container`).
- **Secondary / Icon button**: `border-light-outline-variant` on `surface-container-lowest` (hover: `border-light-primary`).
- **Interactive card**: `border-light-outline-variant` (hover: `border-light-primary`).
- **Copy email button**: Swaps `content_copy` to `check` for `1500ms` upon clipboard write.
- **Visible keyboard focus**: Every interactive link, button, and card uses `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary` with `rounded-sm` or `rounded`.

## Reduced-Motion Behavior

- Only `color`, `opacity`, and `transform` are transitioned (`120ms ease-out` for `state-change`).
- Respect `@media (prefers-reduced-motion: reduce)` by disabling non-essential transitions and setting `transition-duration: 0.01ms` so state changes remain instant without motion.
