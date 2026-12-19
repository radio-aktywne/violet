import { msg } from "@lingui/core/macro";
import { ActionIcon, Group, Text, UnstyledButton } from "@mantine/core";
import { useCallback } from "react";
import { TbPlayerPauseFilled, TbPlayerPlayFilled } from "react-icons/tb";

import type { RecordingPlayButtonInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { usePlayback } from "../../../playback/hooks/use-playback";

export function RecordingPlayButton({
  labeled = false,
  recording,
}: RecordingPlayButtonInput) {
  const { localization } = useLocalization();
  const { playback } = usePlayback();

  const audio = typeof recording.audio === "object" ? recording.audio : null;
  const show = typeof recording.show === "object" ? recording.show : null;
  const ownCover = typeof recording.cover === "object" ? recording.cover : null;
  const showCover = typeof show?.cover === "object" ? show.cover : null;
  const cover = ownCover ?? showCover;

  const current = playback.recording?.slug === recording.slug;
  const playing = current && playback.playing;

  const label = localization.localize(
    playing
      ? msg({ message: "Pause" })
      : current
        ? msg({ message: "Resume" })
        : msg({ message: "Play the recording" }),
  );

  const handlePlay = useCallback(() => {
    if (audio === null) return;

    playback.setRecording({
      cover: cover ? `/api/images/${cover.id}` : undefined,
      show: show
        ? { id: show.id, slug: show.slug, title: show.title ?? undefined }
        : undefined,
      slug: recording.slug,
      title: recording.title,
      url: `/api/audio/${audio.id}`,
    });
    playback.play();
  }, [
    audio,
    cover,
    playback.play,
    playback.setRecording,
    recording.slug,
    recording.title,
    show,
  ]);

  const handleClick = playing ? playback.pause : handlePlay;

  const icon = playing ? (
    <TbPlayerPauseFilled size="50%" />
  ) : (
    <TbPlayerPlayFilled size="50%" />
  );

  return labeled ? (
    <UnstyledButton onClick={handleClick}>
      <Group gap="md" wrap="nowrap">
        <ActionIcon component="span" size="xl" variant="filled">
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
      onClick={handleClick}
      size="xl"
      variant="filled"
    >
      {icon}
    </ActionIcon>
  );
}
