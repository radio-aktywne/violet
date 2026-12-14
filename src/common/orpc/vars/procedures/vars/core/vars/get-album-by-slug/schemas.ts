import * as z from "zod";

import { AlbumSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.object({
    slug: AlbumSchema.shape.slug,
  }),
  Output: AlbumSchema,
};
