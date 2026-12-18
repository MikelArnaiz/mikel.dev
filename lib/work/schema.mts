import { z } from "zod";

const requiredText = z.string().trim().min(1, "Required text cannot be empty");

const outcomeSchema = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("qualitative"),
    label: requiredText,
  }),
  z.strictObject({
    kind: z.literal("quantitative"),
    label: requiredText,
    baseline: requiredText,
    measurementScope: requiredText,
    evidenceSource: requiredText,
  }),
]);

export const caseMetadataSchema = z.strictObject({
  slug: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, digits and single hyphens between words",
    ),
  order: z.number().int().positive(),
  title: requiredText,
  employer: requiredText,
  role: requiredText,
  summary: requiredText,
  outcome: outcomeSchema,
  beneficiary: requiredText,
  tags: z.array(requiredText).min(1),
  metadataDescription: requiredText,
});

export type CaseMetadata = z.infer<typeof caseMetadataSchema>;
