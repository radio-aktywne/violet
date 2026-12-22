import { msg } from "@lingui/core/macro";
import { Text } from "@mantine/core";
import { Card, Kicker } from "@radio-aktywne/ui";
import { compact } from "es-toolkit/array";

import type { InstanceCardInput } from "./types";

import { dayjs } from "../../../../../../common/dates/vars/dayjs";
import { formatTiming } from "../../../../../../common/playback/lib/format-timing";
import { LivePlayButton } from "../../../../../../isomorphic/core/components/live-play-button";
import { ShowCover } from "../../../../../../isomorphic/core/components/show-cover";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";

export function InstanceCard({ instance, now }: InstanceCardInput) {
  const { localization } = useLocalization();

  const show = instance.show;

  const cover = typeof show.cover === "object" ? show.cover : null;

  const start = dayjs(instance.start).unix();
  const end = dayjs(instance.end).unix();

  const current = start <= now && now < end;
  const finished = end <= now;

  const timing = formatTiming({
    locale: localization.locale,
    timing: { end: end, start: start },
  }).formatted;

  const type = {
    live: undefined,
    prerecorded: msg({ message: "Premiere" }),
    replay: msg({ message: "Replay" }),
  }[instance.type];

  const details = compact([
    current && localization.localize(msg({ message: "On air" })),
    timing,
    type && localization.localize(type),
  ]);

  return (
    <Card
      action={current ? <LivePlayButton /> : undefined}
      component={LocalizedLink}
      cover={<ShowCover image={cover} />}
      href={`/shows/${show.slug}`}
      kicker={
        current ? (
          <Kicker>{details.join(" · ")}</Kicker>
        ) : (
          <Text variant="meta">{details.join(" · ")}</Text>
        )
      }
      opacity={finished ? 0.5 : undefined}
      orientation="horizontal"
      title={show.title}
    >
      <Text lineClamp={1} size="lg">
        {show.lead}
      </Text>
    </Card>
  );
}
