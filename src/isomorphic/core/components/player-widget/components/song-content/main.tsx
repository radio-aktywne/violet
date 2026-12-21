import { Image, Text } from "@mantine/core";
import { Player } from "@radio-aktywne/ui";
import { TbMusic } from "react-icons/tb";

import type { SongContentInput } from "./types";

import { formatTime } from "../../../../../../common/dates/lib/format-time";
import { useProgress } from "../../../../../playback/hooks/use-progress";

export function SongContent({ song }: SongContentInput) {
  const { progress } = useProgress({ timing: song.timing });

  return (
    <>
      <Player.Progress
        disabled={true}
        max={progress?.duration}
        rate={progress ? 1 : 0}
        timestamp={progress && progress.timestamp * 1000}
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
          {`${formatTime({ time: progress.position }).formatted} / ${formatTime({ time: progress.duration }).formatted}`}
        </Player.Time>
      )}
    </>
  );
}
