"use client";

import { useMemo, useState } from "react";

import type { PlaybackProviderInput } from "./types";

import { PlaybackContext } from "../../contexts/playback";
import { PlaybackSynchronizer } from "./components/playback-synchronizer";

export function PlaybackProvider({ children, urls }: PlaybackProviderInput) {
  const [file, setFile] = useState<HTMLAudioElement | null>(null);
  const [stream, setStream] = useState<HTMLAudioElement | null>(null);

  const value = useMemo(
    () => ({ elements: { file: file, stream: stream } }),
    [file, stream],
  );

  return (
    <PlaybackContext.Provider value={value}>
      <audio ref={setFile} />
      <audio ref={setStream} />
      <PlaybackSynchronizer urls={urls} />
      {children}
    </PlaybackContext.Provider>
  );
}
