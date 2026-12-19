import type { PlaybackTiming } from "../../types";

export type FormatTimingInput = {
  locale: string;
  timing: PlaybackTiming;
};

export type FormatTimingOutput = {
  formatted: string;
};
