"use client";

import { msg } from "@lingui/core/macro";
import { Text, Title } from "@mantine/core";
import { Kicker, Poster, Reading, Theme } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { compact } from "es-toolkit/array";

import type { ShowWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { MemberLinks } from "../member-links";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { ShowCover } from "../show-cover";

export function ShowWidget({ slug, url }: ShowWidgetInput) {
  const { localization } = useLocalization();

  const showQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getShowBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const show = showQuery.data;

  const cover = typeof show.cover === "object" ? show.cover : null;
  const hosts = (show.hosts ?? []).flatMap((host) =>
    typeof host === "object" ? [host] : [],
  );

  return (
    <Theme theme={{ primaryColor: "ra-red" }}>
      <Poster cover={<ShowCover image={cover} />}>
        <Kicker>
          <Text
            component={LocalizedLink}
            href="/shows"
            inherit={true}
            variant="meta"
          >
            {localization.localize(msg({ message: "Shows" }))}
          </Text>
        </Kicker>
        <Title>{show.title}</Title>
        <Text size="xl">{show.lead}</Text>
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={compact([
          hosts.length > 0 && {
            label: localization.localize(msg({ message: "Hosts" })),
            value: <MemberLinks members={hosts} />,
          },
        ])}
      >
        {show.description && (
          <RichText nodes={show.description.root.children} />
        )}
      </Reading>
    </Theme>
  );
}
