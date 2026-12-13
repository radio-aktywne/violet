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

  const member = memberQuery.data;

  const photo = typeof member.photo === "object" ? member.photo : null;
  const shows = (member.shows?.docs ?? []).flatMap((show) =>
    typeof show === "object" ? [show.title] : [],
  );
  const count = articlesListQuery.data.totalDocs;
  const articles = articlesListQuery.data.docs.slice(0, constants.articles);
  const articlesUrl = createUrl({
    path: "/articles",
    query: { author: member.slug },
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
        </Kicker>
        {member.role && (
          <Text fw="bold" size="xl">
            {member.role}
          </Text>
        )}
        <Title>{member.name}</Title>
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={compact([
          shows.length > 0 && {
            label: localization.localize(msg({ message: "Shows" })),
            value: shows.join(", "),
          },
          count > 0 && {
            label: localization.localize(msg({ message: "Articles" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-orange" }}>
                <Text
                  component={LocalizedLink}
                  href={articlesUrl}
                  inherit={true}
                >
                  {count}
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
    </Theme>
  );
}
