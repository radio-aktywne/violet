import * as z from "zod";

import {
  InstancesModelsEventTypeSchema,
  ListRequestEndSchema,
  ListRequestStartSchema,
} from "../../../../../../../apis/beaver/schemas";
import { ShowSchema } from "../../../../../../../apis/peony/schemas";
import { dayjs } from "../../../../../../../dates/vars/dayjs";
import { constants } from "./constants";

export const Schemas = {
  Input: z
    .object({
      end: ListRequestEndSchema,
      show: ShowSchema.shape.id.optional(),
      start: ListRequestStartSchema,
    })
    .refine(
      ({ end, start }) =>
        !dayjs(end).isAfter(dayjs(start).add(constants.limits.months, "month")),
      { path: ["end"] },
    ),
  Output: z.object({
    instances: z.array(
      z.object({
        end: z.iso.datetime(),
        show: ShowSchema,
        start: z.iso.datetime(),
        type: InstancesModelsEventTypeSchema,
      }),
    ),
  }),
};
