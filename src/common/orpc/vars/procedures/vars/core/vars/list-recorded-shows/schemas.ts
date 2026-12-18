import * as z from "zod";

import { ListShowsResponseSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.undefined(),
  Output: ListShowsResponseSchema,
};
