export type PlaybackContextElements = {
  file: HTMLAudioElement | null;
  stream: HTMLAudioElement | null;
};

export type PlaybackContextValue = {
  elements: PlaybackContextElements;
};
