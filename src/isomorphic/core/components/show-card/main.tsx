import { Text } from "@mantine/core";
import { Card } from "@radio-aktywne/ui";

import type { ShowCardInput } from "./types";

import { LocalizedLink } from "../../../routing/components/localized-link";
import { MemberLinks } from "../member-links";
import { ShowCover } from "../show-cover";

export function ShowCard({ show }: ShowCardInput) {
  const cover = typeof show.cover === "object" ? show.cover : null;
  const hosts = (show.hosts ?? []).flatMap((host) =>
    typeof host === "object" ? [host] : [],
  );

  return (
    <Card
      component={LocalizedLink}
      cover={<ShowCover image={cover} />}
      href={`/shows/${show.slug}`}
      kicker={
        hosts.length > 0 && (
          <Text variant="meta">
            <MemberLinks members={hosts} />
          </Text>
        )
      }
      title={show.title}
    >
      <Text lineClamp={2} size="lg">
        {show.lead}
      </Text>
    </Card>
  );
}
