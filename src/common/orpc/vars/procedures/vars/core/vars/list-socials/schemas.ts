import * as z from "zod";

import { SiteSettingsReadSchema } from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z.undefined(),
  Output: z.object({
    socials: SiteSettingsReadSchema.options[0].shape.socials,
  }),
};
