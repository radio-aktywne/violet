import { useEffect, useState } from "react";

import type { OggPlaybackLibrary } from "./components/ogg-playback";
import type { OggStreamInput } from "./types";

import { usePlayback } from "../../../../isomorphic/playback/hooks/use-playback";
import { useStream } from "../../hooks/use-stream";
import { OggPlayback } from "./components/ogg-playback";
import { OggReading } from "./components/ogg-reading";

export function OggStream({ element, url }: OggStreamInput) {
  const { playback } = usePlayback();
  const { stream } = useStream();

  const [library, setLibrary] = useState<OggPlaybackLibrary>();

  useEffect(() => {
    void import("icecast-metadata-player").then(setLibrary);
  }, []);

  useEffect(() => () => stream.clear(), [stream.clear]);

  return playback.playing && !playback.recording ? (
    library && <OggPlayback element={element} library={library} url={url} />
  ) : (
    <OggReading url={url} />
  );
}
