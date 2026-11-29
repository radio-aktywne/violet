import * as z from "zod";

import { ArticleSchema } from "../../../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.object({
    slug: ArticleSchema.shape.slug,
  }),
  Output: ArticleSchema,
};
