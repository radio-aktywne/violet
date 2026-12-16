export type OggPlaybackLibrary = typeof import("icecast-metadata-player");

export type OggPlaybackInput = {
  element: HTMLAudioElement;
  library: OggPlaybackLibrary;
  url: string;
};
