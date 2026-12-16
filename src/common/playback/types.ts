export type PlaybackTiming = {
  end: number;
  start: number;
};

export type PlaybackSong = {
  artist?: string;
  cover?: string;
  timing?: PlaybackTiming;
  title?: string;
  type: "song";
};

export type PlaybackShow = {
  event?: "live" | "prerecorded" | "replay";
  name?: string;
  timing?: PlaybackTiming;
  title?: string;
  type: "show";
};

export type PlaybackItem = PlaybackShow | PlaybackSong;
