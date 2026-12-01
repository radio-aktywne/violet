import * as z from "zod";

import { ImageSchema } from "../../../../common/apis/peony/schemas";

export const Schemas = {
  Path: z.object({
    id: ImageSchema.shape.id,
  }),
};
