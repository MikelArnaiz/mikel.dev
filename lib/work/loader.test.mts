import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { loadCaseCollection } from "./loader.mts";

const samplesDirectory = fileURLToPath(
  new URL("../../content/samples/", import.meta.url),
);
const qualitativeSource = await readFile(
  join(samplesDirectory, "preview-form-feedback.mdx"),
  "utf8",
);
const quantitativeSource = await readFile(
  join(samplesDirectory, "preview-request-deduplication.mdx"),
  "utf8",
);

async function createCollection(
  t: TestContext,
  sources: Record<string, string>,
) {
  const directory = await mkdtemp(join(tmpdir(), "mikel-work-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await Promise.all(
    Object.entries(sources).map(([name, source]) =>
      writeFile(join(directory, name), source),
    ),
  );
  return directory;
}

test("loads both MDX samples with validated metadata and body", async () => {
  const collection = await loadCaseCollection(samplesDirectory);
  const [quantitative, qualitative] = collection.cases;

  assert.equal(collection.cases.length, 2);
  assert.equal(quantitative.slug, "preview-request-deduplication");
  assert.equal(quantitative.outcome.kind, "quantitative");
  assert.equal(
    quantitative.outcome.baseline,
    "10 requests before the change, compared with 6 after it",
  );
  assert.ok(quantitative.body.includes("```ts"));
  assert.equal(qualitative.outcome.kind, "qualitative");
  assert.ok(qualitative.body.includes("<aside>"));
  assert.ok(qualitative.body.trimStart().startsWith("## Context and problem"));
  assert.equal(collection.getBySlug(qualitative.slug), qualitative);
  assert.equal(collection.getBySlug("unknown-case"), undefined);
  assert.equal(collection.getBySlug("Preview-form-feedback"), undefined);
});

test("preserves the article source and accepts CRLF and a UTF-8 BOM", async (t) => {
  const source = qualitativeSource.replace(/\n/g, "\r\n");
  const closingDelimiter = source.indexOf("\r\n---\r\n", 3) + "\r\n---".length;
  const directory = await createCollection(t, {
    "windows.mdx": `\uFEFF${source}`,
  });

  const { cases } = await loadCaseCollection(directory);
  assert.equal(cases[0].body, source.slice(closingDelimiter));
});

test("orders cases by order then slug, independently of filename", async (t) => {
  const directory = await createCollection(t, {
    "01.mdx": qualitativeSource,
    "02.mdx": quantitativeSource.replace(
      "slug: preview-request-deduplication",
      "slug: z-case",
    ),
    "03.mdx": quantitativeSource.replace(
      "slug: preview-request-deduplication",
      "slug: a-case",
    ),
    "notes.txt": "Ignored",
  });

  const collection = await loadCaseCollection(directory);
  assert.deepEqual(
    collection.cases.map((study) => study.slug),
    ["a-case", "z-case", "preview-form-feedback"],
  );
});

test("supports an empty published collection and keeps samples out of it", async (t) => {
  const directory = await createCollection(t, { ".gitkeep": "" });
  const empty = await loadCaseCollection(directory);
  assert.deepEqual(empty.cases, []);
  assert.equal(empty.getBySlug("unknown-case"), undefined);

  const published = await loadCaseCollection();
  assert.equal(published.getBySlug("preview-form-feedback"), undefined);
  assert.equal(published.getBySlug("preview-request-deduplication"), undefined);
});

test("reports missing, malformed and unclosed frontmatter with source names", async (t) => {
  const directory = await createCollection(t, {
    "missing.mdx": "## Context and problem\n\nSome text.",
    "malformed.mdx": "---\nslug: [\n---\n",
    "unclosed.mdx": "---\nslug: example\n\n## Context and problem\n",
    "duplicate-key.mdx": "---\nslug: first\nslug: second\n---\n",
  });

  await assert.rejects(loadCaseCollection(directory), (error: Error) => {
    for (const file of ["missing", "malformed", "unclosed", "duplicate-key"]) {
      assert.match(error.message, new RegExp(`${file}\\.mdx: frontmatter:`));
    }
    return true;
  });
});

test("reports invalid slugs and missing fields across the whole collection", async (t) => {
  const directory = await createCollection(t, {
    "invalid-slug.mdx": qualitativeSource.replace(
      "slug: preview-form-feedback",
      "slug: Preview_Form",
    ),
    "missing-title.mdx": quantitativeSource.replace(/^title:.*\n/m, ""),
  });

  await assert.rejects(loadCaseCollection(directory), (error: Error) => {
    assert.match(error.message, /invalid-slug\.mdx: slug:/);
    assert.match(error.message, /missing-title\.mdx: title:/);
    return true;
  });
});

test("reports the duplicate slug and both source files", async (t) => {
  const directory = await createCollection(t, {
    "first.mdx": qualitativeSource,
    "second.mdx": qualitativeSource,
  });

  await assert.rejects(
    loadCaseCollection(directory),
    /second\.mdx: slug: duplicate "preview-form-feedback" \(also in .*first\.mdx\)/,
  );
});

test("reports missing quantitative evidence fields", async (t) => {
  const directory = await createCollection(t, {
    "incomplete-evidence.mdx": quantitativeSource.replace(
      /^  (baseline|measurementScope|evidenceSource):.*\n/gm,
      "",
    ),
  });

  await assert.rejects(loadCaseCollection(directory), (error: Error) => {
    assert.match(error.message, /incomplete-evidence\.mdx: outcome\.baseline:/);
    assert.match(error.message, /outcome\.measurementScope:/);
    assert.match(error.message, /outcome\.evidenceSource:/);
    return true;
  });
});

test("rejects malformed MDX and missing, misordered or empty sections", async (t) => {
  const directory = await createCollection(t, {
    "bad-mdx.mdx": qualitativeSource.replace("<aside>", "<broken>"),
    "missing-section.mdx": qualitativeSource.replace(
      "## Contribution",
      "### Contribution",
    ),
    "wrong-order.mdx": qualitativeSource.replace(
      "## Context and problem",
      "## Reflection",
    ),
    "empty-section.mdx": qualitativeSource.replace(
      /(## Contribution\n)[\s\S]*?(## Technical approach)/,
      "$1\n$2",
    ),
    "extra-h1.mdx": qualitativeSource.replace(
      "## Contribution",
      "# Extra title\n\n## Contribution",
    ),
  });

  await assert.rejects(loadCaseCollection(directory), (error: Error) => {
    assert.match(error.message, /bad-mdx\.mdx: body \(MDX\):/);
    assert.match(error.message, /missing-section\.mdx: body: expected/);
    assert.match(error.message, /wrong-order\.mdx: body: expected/);
    assert.match(
      error.message,
      /empty-section\.mdx: body: section "Contribution" is empty/,
    );
    assert.match(error.message, /extra-h1\.mdx: body: the template supplies/);
    return true;
  });
});
