"use client";

import { msg, plural } from "@lingui/core/macro";
import { SimpleGrid, Text, Title } from "@mantine/core";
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

import type { AlbumWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { AlbumCard } from "../album-card";
import { AlbumCover } from "../album-cover";
import { MemberLinks } from "../member-links";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { constants } from "./constants";

export function AlbumWidget({ slug, url }: AlbumWidgetInput) {
  const { localization } = useLocalization();

  const albumQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getAlbumBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const albumsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listAlbums.queryOptions({
      input: { page: 1 },
    }),
  );

  const album = albumQuery.data;

  const cover = typeof album.cover === "object" ? album.cover : null;
  const reviewers = (album.reviewers ?? []).flatMap((reviewer) =>
    typeof reviewer === "object" ? [reviewer] : [],
  );
  const albums = albumsListQuery.data.docs
    .filter((other) => other.id !== album.id)
    .slice(0, constants.limits.cards.albums);

  return (
    <Theme theme={{ primaryColor: "ra-purple" }}>
      <Poster cover={<AlbumCover image={cover} />}>
        <Kicker>
          <Text
            component={LocalizedLink}
            href="/albums"
            inherit={true}
            variant="meta"
          >
            {localization.localize(msg({ message: "Albums" }))}
          </Text>
          {` · ${album.artist}`}
        </Kicker>
        <Title>{album.title}</Title>
        <Text size="xl">{album.lead}</Text>
        {album.url && (
          <Text
            component="a"
            href={album.url}
            rel="noreferrer"
            target="_blank"
            variant="meta"
          >
            {localization.localize(msg({ message: "Listen to the album" }))} ↗
          </Text>
        )}
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={compact([
          reviewers.length > 0 && {
            label: localization.localize(
              msg({
                message: plural(
                  { count: reviewers.length },
                  {
                    one: "Reviewer",
                    other: "Reviewers",
                  },
                ),
              }),
            ),
            value: <MemberLinks members={reviewers} />,
          },
        ])}
      >
        {album.description && (
          <RichText nodes={album.description.root.children} />
        )}
      </Reading>
      {albums.length > 0 && (
        <Section>
          <SectionHeading
            actions={
              <Text component={LocalizedLink} href="/albums" variant="meta">
                {localization.localize(msg({ message: "All" }))} →
              </Text>
            }
            title={localization.localize(msg({ message: "More albums" }))}
          />
          <SimpleGrid cols={6} spacing="xl" verticalSpacing="xl">
            {albums.map((other) => (
              <AlbumCard album={other} key={other.id} />
            ))}
          </SimpleGrid>
        </Section>
      )}
    </Theme>
  );
}
