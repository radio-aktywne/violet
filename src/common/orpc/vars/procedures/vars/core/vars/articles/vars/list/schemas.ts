import {
  ListArticlesRequestSchema,
  ListArticlesResponseSchema,
} from "../../../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: ListArticlesRequestSchema.shape.query,
  Output: ListArticlesResponseSchema,
};
