"use client";

import { msg } from "@lingui/core/macro";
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

import type { MemberWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { ArticleCard } from "../article-card";
import { MemberCover } from "../member-cover";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { ShowCard } from "../show-card";
import { constants } from "./constants";

export function MemberWidget({ slug, url }: MemberWidgetInput) {
  const { localization } = useLocalization();

  const memberQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getMemberBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const articlesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listArticles.queryOptions({
      input: { author: slug, page: 1 },
    }),
  );

  const showsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listShows.queryOptions({
      input: { host: slug },
    }),
  );

  const member = memberQuery.data;

  const photo = typeof member.photo === "object" ? member.photo : null;

  const articlesCount = articlesListQuery.data.totalDocs;
  const articles = articlesListQuery.data.docs.slice(0, constants.articles);
  const articlesUrl = createUrl({
    path: "/articles",
    query: { author: member.slug },
  }).url;

  const showsCount = showsListQuery.data.totalDocs;
  const shows = showsListQuery.data.docs
    .filter((show) => !show.ended)
    .slice(0, constants.shows);
  const showsUrl = createUrl({
    path: "/shows",
    query: { host: member.slug },
  }).url;

  return (
    <Theme theme={{ primaryColor: "ra-pink" }}>
      <Poster cover={<MemberCover image={photo} />}>
        <Kicker>
          <Text
            component={LocalizedLink}
            href="/members"
            inherit={true}
            variant="meta"
          >
            {localization.localize(msg({ message: "Members" }))}
          </Text>
          {member.role && ` · ${member.role}`}
        </Kicker>
        <Title>{member.name}</Title>
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={compact([
          articlesCount > 0 && {
            label: localization.localize(msg({ message: "Articles" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-orange" }}>
                <Text
                  component={LocalizedLink}
                  href={articlesUrl}
                  inherit={true}
                >
                  {articlesCount}
                </Text>
              </Theme>
            ),
          },
          showsCount > 0 && {
            label: localization.localize(msg({ message: "Shows" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-red" }}>
                <Text component={LocalizedLink} href={showsUrl} inherit={true}>
                  {showsCount}
                </Text>
              </Theme>
            ),
          },
        ])}
      >
        {member.bio && <RichText nodes={member.bio.root.children} />}
      </Reading>
      {articles.length > 0 && (
        <Theme theme={{ primaryColor: "ra-orange" }}>
          <Section>
            <SectionHeading
              actions={
                <Text
                  component={LocalizedLink}
                  href={articlesUrl}
                  variant="meta"
                >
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
      {shows.length > 0 && (
        <Theme theme={{ primaryColor: "ra-red" }}>
          <Section>
            <SectionHeading
              actions={
                <Text component={LocalizedLink} href={showsUrl} variant="meta">
                  {localization.localize(msg({ message: "All" }))} →
                </Text>
              }
              title={localization.localize(msg({ message: "Shows" }))}
            />
            <SimpleGrid cols={4} spacing="xl" verticalSpacing="xl">
              {shows.map((show) => (
                <ShowCard key={show.id} show={show} />
              ))}
            </SimpleGrid>
          </Section>
        </Theme>
      )}
    </Theme>
  );
}
