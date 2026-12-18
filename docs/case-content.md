# Case-study content contract

Each approved case is an MDX file directly inside [`content/work/`](../content/work/), with YAML frontmatter between `---` delimiters at the start of the file. The [Zod schema](../lib/work/schema.mts) defines the metadata used by the Work templates. The [loader](../lib/work/loader.mts) validates metadata, required article sections and MDX syntax before a production build proceeds.

The published directory can be empty until the cases are approved. Two fictional examples live in [`content/samples/`](../content/samples/) for tests and the later template review. Both are marked **Preview content** in their titles and articles. The default loader reads only the published directory.

## Frontmatter

All fields are required. Text values are trimmed and must contain text. Unknown frontmatter and outcome fields are rejected.

| Field                 | Contract                                                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `slug`                | Stable, unique URL segment using lowercase ASCII letters, digits and single hyphens between words (e.g. `request-deduplication`). |
| `order`               | Positive integer for editorial ordering. Lower values appear first, with ties sorted by slug using English collation.             |
| `title`               | Concise case title.                                                                                                               |
| `employer`            | Approved employer or project name.                                                                                                |
| `role`                | The engineer's role on the project.                                                                                               |
| `summary`             | Short problem, role and outcome summary for the introduction and cards.                                                           |
| `outcome`             | Outcome kind and label, with evidence fields for quantitative results.                                                            |
| `beneficiary`         | Who benefited from the work.                                                                                                      |
| `tags`                | A list of one or more role-relevant skills.                                                                                       |
| `metadataDescription` | Page-specific description for search engines and link previews.                                                                   |

The frontmatter slug identifies the case regardless of its filename. Lookup is an exact slug match and returns `undefined` if the collection has no such case.

### Outcomes

For qualitative results, use `kind: qualitative` and a specific `label` describing the outcome. Use `kind: quantitative` whenever the headline result reports a number. Quantitative outcomes require all of the following fields in addition to the `label`.

- `baseline` describes what was measured before the change and provides the comparison needed to interpret the result.
- `measurementScope` specifies the measured event or behavior, affected population, conditions and measurement period as applicable.
- `evidenceSource` identifies the approved source of the figure. Add publishable links in the article where available.

See the [qualitative example](../content/samples/preview-form-feedback.mdx) and [quantitative example](../content/samples/preview-request-deduplication.mdx) for complete frontmatter and article examples. Provide equivalent baseline, measurement scope and evidence source in the article for any additional numerical claims. The schema checks the structured headline evidence. Publication review checks claim accuracy, classification, source clearance and confidentiality across the entire case.

## Article body

The template will supply the case title and opening summary. Write the article body under these five plain-text Markdown level-two headings, in this order. Each section must contain content. Use level-three or deeper headings for subsections if needed.

1. **Context and problem** — business or user need, requirements, constraints and measurable success criteria.
2. **Contribution** — personal ownership, responsibilities and the team's contribution.
3. **Technical approach and tradeoffs** — implementation or architecture, a relevant alternative and the consequences of the decision.
4. **Outcome and evidence** — user or business impact, how it was verified and safe, publishable supporting material where available.
5. **Reflection** — what the engineer would revisit and why.

Use the [case-study depth criteria](portfolio-guide.md#4-case-study-depth) and the [brief's evidence requirements](mikel-dev-brief.md#hiring-manager-path) when writing a case. MDX supports Markdown links, lists, fenced code and inline JSX for future template components. The loader compiles trusted repository MDX to check syntax and returns the authored body as a string, without its frontmatter. Rendering and component integration belong to checkpoint 4b.

## Verification

Run `npm test` for loader and schema tests. `npm run build` invokes the same loader through the Next.js production-build phase and fails if a published file has invalid content. Diagnostics include the source path and offending fields or, for duplicate slugs, both source paths. An explicit directory can be passed to `loadCaseCollection` in tests or preview code to use the samples.
