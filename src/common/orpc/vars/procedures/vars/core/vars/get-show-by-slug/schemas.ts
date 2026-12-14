import * as z from "zod";

import { ShowSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.object({
    slug: ShowSchema.shape.slug,
  }),
  Output: ShowSchema,
};
