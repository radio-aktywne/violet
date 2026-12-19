import { msg } from "@lingui/core/macro";
import { ActionIcon } from "@mantine/core";
import { Cover } from "@radio-aktywne/ui";
import { useCallback } from "react";
import { TbPlayerPauseFilled, TbPlayerPlayFilled } from "react-icons/tb";

import type { LivePlayButtonInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { usePlayback } from "../../../playback/hooks/use-playback";

export function LivePlayButton({}: LivePlayButtonInput) {
  const { localization } = useLocalization();
  const { playback } = usePlayback();

  const playing = playback.playing && !playback.recording;

  const label = localization.localize(
    playing ? msg({ message: "Pause" }) : msg({ message: "Listen live" }),
  );

  const handlePlay = useCallback(() => {
    playback.setRecording(undefined);
    playback.play();
  }, [playback.play, playback.setRecording]);

  return (
    <Cover color="ra-red">
      <ActionIcon
        aria-label={label}
        color="ra-green"
        loading={!playback.connected}
        onClick={playing ? playback.pause : handlePlay}
        size="100%"
        variant="filled"
      >
        {playing ? (
          <TbPlayerPauseFilled size="50%" />
        ) : (
          <TbPlayerPlayFilled size="50%" />
        )}
      </ActionIcon>
    </Cover>
  );
}
