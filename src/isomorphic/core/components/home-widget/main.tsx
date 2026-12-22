"use client";

import { msg } from "@lingui/core/macro";
import {
  Divider,
  Grid,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { Kicker, Section, SectionHeading, Theme } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Fragment } from "react";

import type { HomeWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { usePlayback } from "../../../playback/hooks/use-playback";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { AlbumCover } from "../album-cover";
import { ArticleCard } from "../article-card";
import { RecordingCard } from "../recording-card";
import { DefaultPoster } from "./components/default-poster";
import { ScheduleTicker } from "./components/schedule-ticker";
import { ShowPoster } from "./components/show-poster";
import { SongPoster } from "./components/song-poster";
import { constants } from "./constants";

export function HomeWidget({}: HomeWidgetInput) {
  const { localization } = useLocalization();
  const { playback } = usePlayback();

  const albumsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listAlbums.queryOptions(),
  );

  const articlesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listArticles.queryOptions(),
  );

  const recordingsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listRecordings.queryOptions(),
  );

  const [album] = albumsListQuery.data.docs;
  const articles = articlesListQuery.data.docs.slice(
    0,
    constants.limits.cards.articles,
  );
  const recordings = recordingsListQuery.data.docs.slice(
    0,
    constants.limits.cards.recordings,
  );

  const cover = typeof album?.cover === "object" ? album.cover : null;

  return (
    <>
      {!playback.item && <DefaultPoster />}
      {playback.item?.type === "show" && <ShowPoster show={playback.item} />}
      {playback.item?.type === "song" && <SongPoster song={playback.item} />}
      <ScheduleTicker />
      {album && (
        <Theme theme={{ primaryColor: "ra-purple" }}>
          <Section>
            <Grid align="center" gap="xl">
              <Grid.Col span={8}>
                <Stack gap="md">
                  <Kicker>
                    <Text
                      component={LocalizedLink}
                      href="/albums"
                      inherit={true}
                      variant="meta"
                    >
                      {localization.localize(
                        msg({ message: "Album of the week" }),
                      )}
                    </Text>
                    {` · ${album.artist}`}
                  </Kicker>
                  <Title order={2} size="h1">
                    {album.title}
                  </Title>
                  <Text size="xl">{album.lead}</Text>
                  <Group gap="xl">
                    {album.description && (
                      <Text
                        component={LocalizedLink}
                        href={`/albums/${album.slug}`}
                        variant="meta"
                      >
                        {localization.localize(
                          msg({ message: "Read the review" }),
                        )}{" "}
                        →
                      </Text>
                    )}
                    {album.url && (
                      <Text
                        component="a"
                        href={album.url}
                        rel="noreferrer"
                        target="_blank"
                        variant="meta"
                      >
                        {localization.localize(
                          msg({ message: "Listen to the album" }),
                        )}{" "}
                        ↗
                      </Text>
                    )}
                  </Group>
                </Stack>
              </Grid.Col>
              <Grid.Col span={4}>
                <AlbumCover image={cover} />
              </Grid.Col>
            </Grid>
          </Section>
        </Theme>
      )}
      {recordings.length > 0 && (
        <Theme theme={{ primaryColor: "ra-blue" }}>
          <Section>
            <SectionHeading
              actions={
                <Text
                  component={LocalizedLink}
                  href="/recordings"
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
      {articles.length > 0 && (
        <Theme theme={{ primaryColor: "ra-orange" }}>
          <Section>
            <SectionHeading
              actions={
                <Text component={LocalizedLink} href="/articles" variant="meta">
                  {localization.localize(msg({ message: "All" }))} →
                </Text>
              }
              title={localization.localize(msg({ message: "Articles" }))}
            />
            <SimpleGrid cols={3} spacing="xl" verticalSpacing="xl">
              {articles.map((article) => (
                <ArticleCard article={article} key={article.id} />
              ))}
            </SimpleGrid>
          </Section>
        </Theme>
      )}
    </>
  );
}
