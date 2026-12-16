"use client";

import { msg } from "@lingui/core/macro";
import { Divider, Stack, Text, Title } from "@mantine/core";
import {
  Kicker,
  Poster,
  Reading,
  Section,
  SectionHeading,
  Theme,
} from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { compact } from "es-toolkit/array";
import { Fragment } from "react";

import type { ShowWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { MemberLinks } from "../member-links";
import { RecordingCard } from "../recording-card";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { ShowCover } from "../show-cover";
import { constants } from "./constants";

export function ShowWidget({ slug, url }: ShowWidgetInput) {
  const { localization } = useLocalization();

  const showQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getShowBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const recordingsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listRecordings.queryOptions({
      input: { page: 1, show: slug },
    }),
  );

  const show = showQuery.data;

  const cover = typeof show.cover === "object" ? show.cover : null;
  const hosts = (show.hosts ?? []).flatMap((host) =>
    typeof host === "object" ? [host] : [],
  );

  const recordingsCount = recordingsListQuery.data.totalDocs;
  const recordings = recordingsListQuery.data.docs.slice(
    0,
    constants.limits.cards.recordings,
  );
  const recordingsUrl = createUrl({
    path: "/recordings",
    query: { show: show.slug },
  }).url;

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
          recordingsCount > 0 && {
            label: localization.localize(msg({ message: "Recordings" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-blue" }}>
                <Text
                  component={LocalizedLink}
                  href={recordingsUrl}
                  inherit={true}
                >
                  {recordingsCount}
                </Text>
              </Theme>
            ),
          },
        ])}
      >
        {show.description && (
          <RichText nodes={show.description.root.children} />
        )}
      </Reading>
      {recordings.length > 0 && (
        <Theme theme={{ primaryColor: "ra-blue" }}>
          <Section>
            <SectionHeading
              actions={
                <Text
                  component={LocalizedLink}
                  href={recordingsUrl}
                  variant="meta"
                >
                  {localization.localize(msg({ message: "All" }))} →
                </Text>
              }
              title={localization.localize(msg({ message: "Recordings" }))}
            />
            <Stack gap="lg">
              {recordings.map((recording, index) => (
                <Fragment key={recording.id}>
                  {index > 0 && <Divider variant="strong" />}
                  <RecordingCard recording={recording} />
                </Fragment>
              ))}
            </Stack>
          </Section>
        </Theme>
      )}
    </Theme>
  );
}
