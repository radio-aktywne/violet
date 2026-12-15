import * as z from "zod";

import { SiteSettingsReadSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.undefined(),
  Output: z.object({
    partners: SiteSettingsReadSchema.options[0].shape.partners,
  }),
};
