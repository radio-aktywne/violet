import * as z from "zod";

import {
  ListMembersResponseSchema,
  MemberQueryOperationsSchema,
} from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z
    .object({
      query: MemberQueryOperationsSchema.shape.name.unwrap().shape.like,
    })
    .optional(),
  Output: ListMembersResponseSchema,
};
