import * as z from "zod";

import {
  ArticleQueryOperationsSchema,
  ListArticlesRequestSchema,
  ListArticlesResponseSchema,
  MemberSchema,
} from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z
    .object({
      author: MemberSchema.shape.slug.optional(),
      page: ListArticlesRequestSchema.shape.query.unwrap().shape.page,
      query: ArticleQueryOperationsSchema.shape.title.unwrap().shape.like,
    })
    .optional(),
  Output: ListArticlesResponseSchema,
};
