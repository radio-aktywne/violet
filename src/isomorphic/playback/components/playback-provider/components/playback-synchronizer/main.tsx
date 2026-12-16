import { useDocumentVisibility, useIdle } from "@mantine/hooks";
import { trimEnd } from "es-toolkit/string";
import { useEffect, useState } from "react";

import type { PlaybackSynchronizerInput } from "./types";

import { OggStream } from "../../../../../../client/playback/components/ogg-stream";
import { createUrl } from "../../../../../../common/generic/lib/create-url";
import { Hydrated } from "../../../../../generic/components/hydrated";
import { usePlayback } from "../../../../hooks/use-playback";
import { constants } from "./constants";

export function PlaybackSynchronizer({ urls }: PlaybackSynchronizerInput) {
  const { playback } = usePlayback();

  const idle = useIdle(constants.idle.timeout);
  const visibility = useDocumentVisibility();

  const [element, setElement] = useState<HTMLAudioElement | null>(null);

  const active = playback.playing || (visibility === "visible" && !idle);

  useEffect(() => {
    if (element === null) return;

    element.muted = playback.muted;
    element.volume = playback.volume / 100;
  }, [element, playback.muted, playback.volume]);

  const { url: oggUrl } = createUrl({
    host: urls.quokka.host,
    path: `${trimEnd(urls.quokka.path ?? "", "/")}/${urls.quokka.mount}.opus`,
    port: urls.quokka.port,
    scheme: urls.quokka.scheme,
  });

  return (
    <>
      <audio ref={setElement} />
      <Hydrated>
        {element && active && <OggStream element={element} url={oggUrl} />}
      </Hydrated>
    </>
  );
}
