"use client";

import { msg } from "@lingui/core/macro";
import { Box, Divider, Flex, Loader, Stack, Text, Title } from "@mantine/core";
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
import { formatRange } from "../../../../common/dates/lib/format-range";
import { dayjs } from "../../../../common/dates/vars/dayjs";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { Hydrated } from "../../../generic/components/hydrated";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { LivePlayButton } from "../live-play-button";
import { MemberLinks } from "../member-links";
import { RecordingCard } from "../recording-card";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { ShowCover } from "../show-cover";
import { constants } from "./constants";

export function ShowWidget({ schedule, slug, url }: ShowWidgetInput) {
  const { localization } = useLocalization();

  const showQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getShowBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const instancesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listInstances.queryOptions({
      input: {
        end: schedule.end,
        show: showQuery.data.id,
        start: schedule.start,
      },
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

  const [instance] = instancesListQuery.data.instances;

  const live =
    instance !== undefined && !dayjs(instance.start).isAfter(schedule.start);

  const airing = instance && {
    end: dayjs(instance.end).locale(localization.locale),
    label: live ? msg({ message: "On air" }) : msg({ message: "Next airing" }),
    start: dayjs(instance.start).locale(localization.locale),
  };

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
          {live && ` · ${localization.localize(msg({ message: "On air" }))}`}
        </Kicker>
        <Title>{show.title}</Title>
        <Text size="xl">{show.lead}</Text>
        {live && <LivePlayButton labeled={true} />}
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={compact([
          hosts.length > 0 && {
            label: localization.localize(msg({ message: "Hosts" })),
            value: <MemberLinks members={hosts} />,
          },
          airing && {
            label: localization.localize(airing.label),
            value: (
              <Hydrated
                fallback={
                  <Box component="span" display="block" pos="relative">
                    <Text
                      aria-hidden={true}
                      component="span"
                      inherit={true}
                      opacity={0}
                    >
                      {
                        formatRange({
                          end: airing.end.utc(),
                          start: airing.start.utc(),
                        }).formatted
                      }
                    </Text>
                    <Flex
                      align="center"
                      component="span"
                      inset={0}
                      justify="flex-end"
                      pos="absolute"
                    >
                      <Loader size="sm" />
                    </Flex>
                  </Box>
                }
              >
                {
                  formatRange({ end: airing.end, start: airing.start })
                    .formatted
                }
              </Hydrated>
            ),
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
