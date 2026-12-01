import * as z from "zod";

import { ListArticlesResponseSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.object({
    page: z.int().positive(),
  }),
  Output: ListArticlesResponseSchema,
};
