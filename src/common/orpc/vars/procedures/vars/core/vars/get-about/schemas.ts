import * as z from "zod";

import { AboutUsReadSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.undefined(),
  Output: z.object({
    content: AboutUsReadSchema.options[0].shape.content,
  }),
};
