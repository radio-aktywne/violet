import type { ReadonlyState } from "../../../state/types";

export type UsePlaybackPlayback = ReadonlyState["playback"] & {
  mute: () => void;
  pause: () => void;
  play: () => void;
  setVolume: (volume: number) => void;
  unmute: () => void;
};

export type UsePlaybackInput = object;

export type UsePlaybackOutput = {
  playback: UsePlaybackPlayback;
};
