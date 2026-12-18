import { useDocumentVisibility, useIdle } from "@mantine/hooks";
import { compact } from "es-toolkit/array";
import { trimEnd } from "es-toolkit/string";
import { useEffect } from "react";

import type { PlaybackSynchronizerInput } from "./types";

import { FilePlayback } from "../../../../../../client/playback/components/file-playback";
import { OggStream } from "../../../../../../client/playback/components/ogg-stream";
import { createUrl } from "../../../../../../common/generic/lib/create-url";
import { Hydrated } from "../../../../../generic/components/hydrated";
import { useSafeContext } from "../../../../../generic/hooks/use-safe-context";
import { PlaybackContext } from "../../../../contexts/playback";
import { usePlayback } from "../../../../hooks/use-playback";
import { constants } from "./constants";

export function PlaybackSynchronizer({ urls }: PlaybackSynchronizerInput) {
  const { elements } = useSafeContext(PlaybackContext);
  const { playback } = usePlayback();

  const idle = useIdle(constants.idle.timeout, { initialState: false });
  const visibility = useDocumentVisibility();

  const active = playback.playing || (visibility === "visible" && !idle);

  useEffect(() => {
    for (const element of compact([elements.file, elements.stream])) {
      element.muted = playback.muted;
      element.volume = playback.volume / 100;
    }
  }, [elements.file, elements.stream, playback.muted, playback.volume]);

  const { url: oggUrl } = createUrl({
    host: urls.quokka.host,
    path: `${trimEnd(urls.quokka.path ?? "", "/")}/${urls.quokka.mount}.opus`,
    port: urls.quokka.port,
    scheme: urls.quokka.scheme,
  });

  return (
    <Hydrated>
      {elements.file && playback.recording && (
        <FilePlayback element={elements.file} url={playback.recording.url} />
      )}
      {elements.stream && active && (
        <OggStream element={elements.stream} url={oggUrl} />
      )}
    </Hydrated>
  );
}
