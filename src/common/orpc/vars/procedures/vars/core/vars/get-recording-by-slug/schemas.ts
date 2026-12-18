import * as z from "zod";

import { RecordingSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.object({
    slug: RecordingSchema.shape.slug,
  }),
  Output: RecordingSchema,
};
