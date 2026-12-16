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

import type { RecordingWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { formatDuration } from "../../../../common/dates/lib/format-duration";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { RecordingCard } from "../recording-card";
import { RecordingCover } from "../recording-cover";
import { RecordingPlayButton } from "../recording-play-button";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { ShowLinks } from "../show-links";
import { constants } from "./constants";

export function RecordingWidget({ slug, url }: RecordingWidgetInput) {
  const { localization } = useLocalization();

  const recordingQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getRecordingBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const recording = recordingQuery.data;

  const audio = typeof recording.audio === "object" ? recording.audio : null;
  const show = typeof recording.show === "object" ? recording.show : null;
  const ownCover = typeof recording.cover === "object" ? recording.cover : null;
  const showCover = typeof show?.cover === "object" ? show.cover : null;
  const cover = ownCover ?? showCover;

  const recordingsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listRecordings.queryOptions({
      input: { page: 1, show: show?.slug },
    }),
  );

  const duration = audio?.duration
    ? formatDuration({ duration: audio.duration, locale: localization.locale })
        .formatted
    : undefined;

  const recordings = recordingsListQuery.data.docs
    .filter((other) => other.id !== recording.id)
    .slice(0, constants.limits.cards.recordings);
  const recordingsUrl = createUrl({
    path: "/recordings",
    query: show ? { show: show.slug } : undefined,
  }).url;

  const name = show?.title;

  return (
    <Theme theme={{ primaryColor: "ra-blue" }}>
      <Poster cover={<RecordingCover image={cover} />}>
        <Kicker>
          <Text
            component={LocalizedLink}
            href="/recordings"
            inherit={true}
            variant="meta"
          >
            {localization.localize(msg({ message: "Recordings" }))}
          </Text>
          {duration && ` · ${duration}`}
        </Kicker>
        <Title>{recording.title}</Title>
        <Text size="xl">{recording.lead}</Text>
        <RecordingPlayButton labeled={true} recording={recording} />
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={compact([
          show && {
            label: localization.localize(msg({ message: "Show" })),
            value: <ShowLinks shows={[show]} />,
          },
        ])}
      >
        {recording.description && (
          <RichText nodes={recording.description.root.children} />
        )}
      </Reading>
      {recordings.length > 0 && (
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
            title={localization.localize(
              name
                ? msg({ message: `More from ${name}` })
                : msg({ message: "More recordings" }),
            )}
          />
          <Stack gap="lg">
            {recordings.map((other, index) => (
              <Fragment key={other.id}>
                {index > 0 && <Divider variant="strong" />}
                <RecordingCard recording={other} />
              </Fragment>
            ))}
          </Stack>
        </Section>
      )}
    </Theme>
  );
}
