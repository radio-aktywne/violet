import * as z from "zod";

export const Schemas = {
  Path: z.object({
    slug: z.string(),
  }),
  Query: undefined as never,
};
