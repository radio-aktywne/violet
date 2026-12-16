import type { PlaybackTiming } from "../../../../common/playback/types";

export type UseProgressProgress = {
  duration: number;
  position: number;
};

export type UseProgressInput = {
  timing?: PlaybackTiming;
};

export type UseProgressOutput = {
  progress?: UseProgressProgress;
};
