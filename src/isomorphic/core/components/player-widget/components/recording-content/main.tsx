import { msg } from "@lingui/core/macro";
import { Image, Text } from "@mantine/core";
import { Player } from "@radio-aktywne/ui";
import { useCallback, useState } from "react";
import { TbHeadphones } from "react-icons/tb";

import type { RecordingContentInput } from "./types";

import { formatTime } from "../../../../../../common/dates/lib/format-time";
import { useLocalization } from "../../../../../localization/hooks/use-localization";
import { useAudio } from "../../../../../playback/hooks/use-audio";
import { LocalizedLink } from "../../../../../routing/components/localized-link";
import { ShowLinks } from "../../../show-links";

export function RecordingContent({ recording }: RecordingContentInput) {
  const { localization } = useLocalization();
  const { audio } = useAudio();

  const [seeking, setSeeking] = useState<number>();

  const handleSeek = useCallback(
    (time: number) => {
      audio.seek(time);
      setSeeking(undefined);
    },
    [audio.seek],
  );

  const position = seeking ?? audio.progress?.position ?? 0;

  return (
    <>
      <Player.Progress
        disabled={!audio.progress}
        label={(time) => formatTime({ time: time }).formatted}
        max={audio.progress?.duration}
        onChange={setSeeking}
        onChangeEnd={handleSeek}
        rate={audio.progress?.rate}
        thumbLabel={localization.localize(msg({ message: "Progress" }))}
        value={position}
      />
      <Player.Cover>
        {recording.cover ? (
          <Image alt="" src={recording.cover} />
        ) : (
          <TbHeadphones />
        )}
      </Player.Cover>
      <Player.Kicker>
        <Text truncate="end" variant="meta">
          {localization.localize(msg({ message: "Recording" }))}
          {recording.show && (
            <>
              {" · "}
              <ShowLinks shows={[recording.show]} />
            </>
          )}
        </Text>
      </Player.Kicker>
      <Player.Title
        component={LocalizedLink}
        href={`/recordings/${recording.slug}`}
      >
        {recording.title}
      </Player.Title>
      {audio.progress && (
        <Player.Time>
          {`${formatTime({ time: position }).formatted} / ${formatTime({ time: audio.progress.duration }).formatted}`}
        </Player.Time>
      )}
    </>
  );
}
