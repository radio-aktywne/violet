import * as z from "zod";

export const Schemas = {
  Path: undefined as never,
  Query: z.object({
    host: z.string().trim().min(1).optional().catch(undefined),
    query: z.string().trim().min(1).optional().catch(undefined),
  }),
};
