import type { OggMetadata } from "icecast-metadata-player";

import { msg } from "@lingui/core/macro";
import { useEffect, useEffectEvent } from "react";

import type { OggPlaybackInput } from "./types";

import { useNotifications } from "../../../../../../isomorphic/notifications/hooks/use-notifications";
import { usePlayback } from "../../../../../../isomorphic/playback/hooks/use-playback";
import { useStream } from "../../../../hooks/use-stream";

export function OggPlayback({ element, library, url }: OggPlaybackInput) {
  const { notifications } = useNotifications();
  const { playback } = usePlayback();
  const { stream } = useStream();

  const handleStop = useEffectEvent(() => {
    playback.pause();
    notifications.error({
      message: msg({ message: "Failed to play the radio" }),
    });
  });

  useEffect(() => {
    const controller = new AbortController();

    const { default: IcecastMetadataPlayer } = library;

    const player = new IcecastMetadataPlayer(url, {
      audioElement: element,
      metadataTypes: ["ogg"],
      onMetadata: (metadata: OggMetadata) => stream.receive(metadata),
      onStop: () => controller.signal.aborted || handleStop(),
    });

    void player.play();

    return () => {
      controller.abort();
      void player.detachAudioElement();
    };
  }, [element, library, stream.receive, url]);

  return null;
}
