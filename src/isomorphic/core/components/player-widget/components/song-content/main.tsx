import { Image, Text } from "@mantine/core";
import { Player } from "@radio-aktywne/ui";
import { TbMusic } from "react-icons/tb";

import type { SongContentInput } from "./types";

import { useProgress } from "../../../../../playback/hooks/use-progress";
import { formatTime } from "./utils";

export function SongContent({ song }: SongContentInput) {
  const { progress } = useProgress({ timing: song.timing });

  return (
    <>
      <Player.Progress
        disabled={true}
        max={progress?.duration}
        value={progress?.position ?? 0}
      />
      <Player.Cover>
        {song.cover ? <Image alt="" src={song.cover} /> : <TbMusic />}
      </Player.Cover>
      {song.artist && (
        <Player.Kicker>
          <Text truncate="end" variant="meta">
            {song.artist}
          </Text>
        </Player.Kicker>
      )}
      {song.title && <Player.Title>{song.title}</Player.Title>}
      {progress && (
        <Player.Time>
          {`${formatTime(progress.position)} / ${formatTime(progress.duration)}`}
        </Player.Time>
      )}
    </>
  );
}
