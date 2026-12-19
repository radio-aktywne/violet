import { msg } from "@lingui/core/macro";
import { ActionIcon, Group, Text, UnstyledButton } from "@mantine/core";
import { useCallback } from "react";
import { TbPlayerPauseFilled, TbPlayerPlayFilled } from "react-icons/tb";

import type { LivePlayButtonInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { usePlayback } from "../../../playback/hooks/use-playback";

export function LivePlayButton({
  labeled = false,
  size = "xl",
}: LivePlayButtonInput) {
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

  const handleClick = playing ? playback.pause : handlePlay;

  const icon = playing ? (
    <TbPlayerPauseFilled size="50%" />
  ) : (
    <TbPlayerPlayFilled size="50%" />
  );

  return labeled ? (
    <UnstyledButton disabled={!playback.connected} onClick={handleClick}>
      <Group gap="md" wrap="nowrap">
        <ActionIcon
          color="ra-green"
          component="span"
          loading={!playback.connected}
          size={size}
          variant="filled"
        >
          {icon}
        </ActionIcon>
        <Text fw="bold" size="lg">
          {label}
        </Text>
      </Group>
    </UnstyledButton>
  ) : (
    <ActionIcon
      aria-label={label}
      color="ra-green"
      loading={!playback.connected}
      onClick={handleClick}
      size={size}
      variant="filled"
    >
      {icon}
    </ActionIcon>
  );
}
