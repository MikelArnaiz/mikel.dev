import assert from "node:assert/strict";
import { test } from "node:test";
import { caseMetadataSchema } from "./schema.mts";

const metadata = {
  slug: "example-case",
  order: 1,
  title: "Example case",
  employer: "Fictional employer",
  role: "Example engineer",
  summary: "A fictional improvement",
  outcome: { kind: "qualitative", label: "Clearer feedback" },
  beneficiary: "Example users",
  tags: ["React"],
  metadataDescription: "A fictional test case",
};

const quantitativeOutcome = {
  kind: "quantitative",
  label: "40% fewer requests",
  baseline: "10 requests before the change",
  measurementScope: "One scripted cold-cache visit",
  evidenceSource: "Fictional request log",
};

test("accepts qualitative and quantitative outcomes", () => {
  assert.equal(caseMetadataSchema.parse(metadata).outcome.kind, "qualitative");
  assert.deepEqual(
    caseMetadataSchema.parse({ ...metadata, outcome: quantitativeOutcome })
      .outcome,
    quantitativeOutcome,
  );
});

test("requires every metadata field and rejects empty text and tags", () => {
  for (const field of Object.keys(metadata)) {
    const incomplete: Record<string, unknown> = { ...metadata };
    delete incomplete[field];
    const result = caseMetadataSchema.safeParse(incomplete);
    assert.equal(result.success, false, `accepted missing ${field}`);
  }

  for (const field of [
    "title",
    "employer",
    "role",
    "summary",
    "beneficiary",
    "metadataDescription",
  ]) {
    const result = caseMetadataSchema.safeParse({ ...metadata, [field]: "  " });
    assert.equal(result.success, false, `accepted empty ${field}`);
  }

  assert.equal(
    caseMetadataSchema.safeParse({ ...metadata, tags: [] }).success,
    false,
  );
  assert.equal(
    caseMetadataSchema.safeParse({ ...metadata, tags: [" "] }).success,
    false,
  );
  assert.equal(
    caseMetadataSchema.safeParse({ ...metadata, order: 0 }).success,
    false,
  );
});

test("requires canonical, URL-safe slugs", () => {
  for (const slug of [
    "Example",
    "example_case",
    "two words",
    "two--words",
    "-example",
    "example-",
    " example",
    "../example",
    "ejémplo",
    "",
  ]) {
    assert.equal(
      caseMetadataSchema.safeParse({ ...metadata, slug }).success,
      false,
      `accepted ${slug}`,
    );
  }

  assert.equal(
    caseMetadataSchema.parse({ ...metadata, slug: "case-123" }).slug,
    "case-123",
  );
});

test("requires every quantitative evidence field to contain text", () => {
  for (const field of ["baseline", "measurementScope", "evidenceSource"]) {
    const incomplete: Record<string, unknown> = { ...quantitativeOutcome };
    delete incomplete[field];

    for (const outcome of [
      incomplete,
      { ...quantitativeOutcome, [field]: " " },
    ]) {
      const result = caseMetadataSchema.safeParse({ ...metadata, outcome });
      assert.equal(result.success, false, `accepted incomplete ${field}`);
      assert.ok(
        result.error?.issues.some(
          (issue) => issue.path.join(".") === `outcome.${field}`,
        ),
      );
    }
  }
});

test("rejects unknown frontmatter fields and outcome kinds", () => {
  assert.equal(
    caseMetadataSchema.safeParse({ ...metadata, typo: "value" }).success,
    false,
  );
  assert.equal(
    caseMetadataSchema.safeParse({
      ...metadata,
      outcome: { kind: "numeric", label: "40%" },
    }).success,
    false,
  );
});
