import * as z from "zod";

import { ListMembersResponseSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.undefined(),
  Output: ListMembersResponseSchema,
};
