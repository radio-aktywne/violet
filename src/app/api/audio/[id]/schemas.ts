import * as z from "zod";

import { AudioSchema } from "../../../../common/apis/peony/schemas";

export const Schemas = {
  Path: z.object({
    id: AudioSchema.shape.id,
  }),
};
