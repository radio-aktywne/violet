import * as z from "zod";

import {
  ListRecordingsRequestSchema,
  ListRecordingsResponseSchema,
  RecordingQueryOperationsSchema,
  ShowSchema,
} from "../../../../../../../apis/peony/schemas";

export const Schemas = {
  Input: z
    .object({
      page: ListRecordingsRequestSchema.shape.query.unwrap().shape.page,
      query: RecordingQueryOperationsSchema.shape.title.unwrap().shape.like,
      show: ShowSchema.shape.slug.optional(),
    })
    .optional(),
  Output: ListRecordingsResponseSchema,
};
