"use client";

import type { PlaybackProviderInput } from "./types";

import { PlaybackSynchronizer } from "./components/playback-synchronizer";

export function PlaybackProvider({ children, urls }: PlaybackProviderInput) {
  return (
    <>
      <PlaybackSynchronizer urls={urls} />
      {children}
    </>
  );
}
