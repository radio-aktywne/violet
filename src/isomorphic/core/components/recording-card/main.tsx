import { Text } from "@mantine/core";
import { Card } from "@radio-aktywne/ui";

import type { RecordingCardInput } from "./types";

import { formatDuration } from "../../../../common/dates/lib/format-duration";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { RecordingCover } from "../recording-cover";
import { RecordingPlayButton } from "../recording-play-button";
import { ShowLinks } from "../show-links";

export function RecordingCard({ recording }: RecordingCardInput) {
  const { localization } = useLocalization();

  const audio = typeof recording.audio === "object" ? recording.audio : null;
  const show = typeof recording.show === "object" ? recording.show : null;
  const ownCover = typeof recording.cover === "object" ? recording.cover : null;
  const showCover = typeof show?.cover === "object" ? show.cover : null;
  const cover = ownCover ?? showCover;

  const duration = audio?.duration
    ? formatDuration({ duration: audio.duration, locale: localization.locale })
        .formatted
    : undefined;

  return (
    <Card
      action={<RecordingPlayButton recording={recording} />}
      component={LocalizedLink}
      cover={<RecordingCover image={cover} />}
      href={`/recordings/${recording.slug}`}
      kicker={
        show || duration ? (
          <Text variant="meta">
            {show && <ShowLinks shows={[show]} />}
            {show && duration && " · "}
            {duration}
          </Text>
        ) : undefined
      }
      orientation="horizontal"
      title={recording.title}
    >
      <Text lineClamp={1} size="lg">
        {recording.lead}
      </Text>
    </Card>
  );
}
