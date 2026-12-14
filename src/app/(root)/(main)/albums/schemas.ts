import * as z from "zod";

export const Schemas = {
  Path: undefined as never,
  Query: z.object({
    page: z.coerce.number().int().positive().catch(1),
    query: z.string().trim().min(1).optional().catch(undefined),
    reviewer: z.string().trim().min(1).optional().catch(undefined),
  }),
};
