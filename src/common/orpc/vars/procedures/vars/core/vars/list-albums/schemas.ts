import * as z from "zod";

import {
  AlbumQueryOperationsSchema,
  ListAlbumsRequestSchema,
  ListAlbumsResponseSchema,
  MemberSchema,
} from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z
    .object({
      page: ListAlbumsRequestSchema.shape.query.unwrap().shape.page,
      query: AlbumQueryOperationsSchema.shape.title.unwrap().shape.like,
      reviewer: MemberSchema.shape.slug.optional(),
    })
    .optional(),
  Output: ListAlbumsResponseSchema,
};
