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
  id?: string;
  name?: string;
  timing?: PlaybackTiming;
  title?: string;
  type: "show";
};

export type PlaybackItem = PlaybackShow | PlaybackSong;

export type PlaybackRecordingShow = {
  id: string;
  slug: string;
  title?: string;
};

export type PlaybackRecording = {
  cover?: string;
  show?: PlaybackRecordingShow;
  slug: string;
  title: string;
  url: string;
};
