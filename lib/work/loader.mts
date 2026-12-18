import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { compileSync, createProcessor } from "@mdx-js/mdx";
import remarkFrontmatter from "remark-frontmatter";
import { parse as parseYaml } from "yaml";
import { caseMetadataSchema, type CaseMetadata } from "./schema.mts";

export type CaseStudy = CaseMetadata & { body: string };

type CaseCollection = {
  cases: readonly CaseStudy[];
  getBySlug: (slug: string) => CaseStudy | undefined;
};

const processor = createProcessor({ remarkPlugins: [remarkFrontmatter] });

const requiredSections = [
  "Context and problem",
  "Contribution",
  "Technical approach and tradeoffs",
  "Outcome and evidence",
  "Reflection",
];

function validateSections(tree: ReturnType<typeof processor.parse>) {
  const sections = tree.children.flatMap((node, index) => {
    if (node.type !== "heading" || node.depth !== 2) return [];

    const [text] = node.children;
    const title =
      node.children.length === 1 && text.type === "text" ? text.value : "";
    return [{ title, index }];
  });

  if (
    sections.length !== requiredSections.length ||
    sections.some((section, index) => section.title !== requiredSections[index])
  ) {
    throw new Error(
      `body: expected these level-two headings in order: ${requiredSections.join(", ")}`,
    );
  }

  if (
    tree.children.some((node) => node.type === "heading" && node.depth === 1)
  ) {
    throw new Error("body: the template supplies the level-one heading");
  }

  for (const [index, section] of sections.entries()) {
    const end = sections[index + 1]?.index ?? tree.children.length;
    const content = tree.children.slice(section.index + 1, end);
    if (
      !content.some(
        (node) => node.type !== "heading" && node.type !== "mdxjsEsm",
      )
    ) {
      throw new Error(`body: section "${section.title}" is empty`);
    }
  }
}

function parseCase(source: string, path: string): CaseStudy {
  const file = { path, value: source.replace(/^\uFEFF/, "") };
  let tree: ReturnType<typeof processor.parse>;
  try {
    tree = processor.parse(file);
  } catch (error) {
    throw new Error(`body (MDX): ${error}`, { cause: error });
  }

  const frontmatter = tree.children[0];
  if (frontmatter?.type !== "yaml") {
    throw new Error(
      "frontmatter: expected an opening and closing --- delimiter",
    );
  }

  let data: unknown;
  try {
    data = parseYaml(frontmatter.value);
  } catch (error) {
    throw new Error(`frontmatter: ${error}`, { cause: error });
  }

  const result = caseMetadataSchema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`,
    );
    throw new Error(issues.join("\n"));
  }

  validateSections(tree);

  const endOffset = frontmatter.position?.end.offset;
  if (endOffset === undefined) {
    throw new Error("frontmatter: could not locate the closing delimiter");
  }

  const body = file.value.slice(endOffset).trim();
  try {
    // Compile the source to catch MDX errors without executing its JavaScript.
    compileSync(file, { remarkPlugins: [remarkFrontmatter] });
  } catch (error) {
    throw new Error(`body (MDX): ${error}`, { cause: error });
  }

  return { ...result.data, body };
}

export async function loadCaseCollection(
  directory = join(process.cwd(), "content", "work"),
): Promise<CaseCollection> {
  const filenames = (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name)
    .sort();

  const cases: CaseStudy[] = [];
  const sourcesBySlug = new Map<string, string>();
  const errors: string[] = [];

  for (const filename of filenames) {
    const path = join(directory, filename);
    try {
      const source = await readFile(path, "utf8");
      const study = parseCase(source, path);
      const previousSource = sourcesBySlug.get(study.slug);

      if (previousSource) {
        throw new Error(
          `slug: duplicate "${study.slug}" (also in ${previousSource})`,
        );
      }

      sourcesBySlug.set(study.slug, path);
      cases.push(study);
    } catch (error) {
      errors.push(
        `${path}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  if (errors.length > 0) {
    throw new Error(`Invalid case content:\n${errors.join("\n")}`);
  }

  cases.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug, "en"));

  return {
    cases,
    getBySlug: (slug) => cases.find((study) => study.slug === slug),
  };
}
