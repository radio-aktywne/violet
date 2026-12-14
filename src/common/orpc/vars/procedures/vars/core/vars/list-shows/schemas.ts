import * as z from "zod";

import {
  ListShowsResponseSchema,
  MemberSchema,
  ShowQueryOperationsSchema,
} from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z
    .object({
      host: MemberSchema.shape.slug.optional(),
      query: ShowQueryOperationsSchema.shape.title.unwrap().shape.like,
    })
    .optional(),
  Output: ListShowsResponseSchema,
};
