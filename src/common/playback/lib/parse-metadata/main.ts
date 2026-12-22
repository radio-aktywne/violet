import type { ParseMetadataInput, ParseMetadataOutput } from "./types";

import { Schemas } from "./schemas";
import { decodeCover, getTiming } from "./utils";

export function parseMetadata({
  metadata,
}: ParseMetadataInput): ParseMetadataOutput {
  const { data: fields } = Schemas.Metadata.safeParse(metadata);

  switch (fields?.type) {
    case "show":
      return {
        item: {
          event: fields.event_type,
          id: fields.show_id,
          name: fields.show_name,
          timing: getTiming(fields.start, fields.end),
          title: fields.title,
          type: fields.type,
        },
      };
    case "song":
      return {
        item: {
          artist: fields.artist,
          cover: decodeCover(fields.metadata_block_picture),
          timing: getTiming(fields.start, fields.end),
          title: fields.title,
          type: fields.type,
        },
      };
    default:
      return { item: undefined };
  }
}
