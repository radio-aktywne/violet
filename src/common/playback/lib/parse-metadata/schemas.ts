import { mapKeys } from "es-toolkit/object";
import * as z from "zod";

export const Schemas = {
  Metadata: z
    .record(z.string(), z.string())
    .transform((metadata) => mapKeys(metadata, (_, key) => key.toLowerCase()))
    .pipe(
      z.discriminatedUnion("type", [
        z.object({
          end: z.iso.datetime().optional(),
          event_type: z.enum(["live", "prerecorded", "replay"]).optional(),
          show_id: z.string().optional(),
          show_name: z.string().optional(),
          start: z.iso.datetime().optional(),
          title: z.string().optional(),
          type: z.literal("show"),
        }),
        z.object({
          artist: z.string().optional(),
          end: z.iso.datetime().optional(),
          metadata_block_picture: z.base64().optional(),
          start: z.iso.datetime().optional(),
          title: z.string().optional(),
          type: z.literal("song"),
        }),
      ]),
    ),
};
