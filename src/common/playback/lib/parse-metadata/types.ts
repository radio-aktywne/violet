import type { PlaybackItem } from "../../types";

export type ParseMetadataInput = {
  metadata: unknown;
};

export type ParseMetadataOutput = {
  item?: PlaybackItem;
};
