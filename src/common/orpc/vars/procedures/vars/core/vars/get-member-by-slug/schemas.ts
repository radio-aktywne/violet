import * as z from "zod";

import { MemberSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.object({
    slug: MemberSchema.shape.slug,
  }),
  Output: MemberSchema,
};
