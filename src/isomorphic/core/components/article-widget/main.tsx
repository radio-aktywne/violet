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

import type { ArticleWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { dayjs } from "../../../../common/dates/vars/dayjs";
import { Hydrated } from "../../../generic/components/hydrated";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { ArticleCard } from "../article-card";
import { ArticleCover } from "../article-cover";
import { MemberLinks } from "../member-links";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { constants } from "./constants";

export function ArticleWidget({ slug, url }: ArticleWidgetInput) {
  const { localization } = useLocalization();

  const articleQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getArticleBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const articlesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listArticles.queryOptions({
      input: { page: 1 },
    }),
  );

  const article = articleQuery.data;

  const cover = typeof article.cover === "object" ? article.cover : null;
  const authors = (article.authors ?? []).flatMap((author) =>
    typeof author === "object" ? [author] : [],
  );
  const articles = articlesListQuery.data.docs
    .filter((other) => other.id !== article.id)
    .slice(0, constants.limits.cards.articles);

  return (
    <Theme theme={{ primaryColor: "ra-orange" }}>
      <Poster cover={<ArticleCover image={cover} />}>
        <Kicker>
          <Text
            component={LocalizedLink}
            href="/articles"
            inherit={true}
            variant="meta"
          >
            {localization.localize(msg({ message: "Articles" }))}
          </Text>
          {article.publishedAt && (
            <>
              {" · "}
              <Hydrated
                fallback={
                  <Text
                    aria-hidden={true}
                    component="span"
                    inherit={true}
                    opacity={0}
                  >
                    {dayjs
                      .utc(article.publishedAt)
                      .locale(localization.locale)
                      .format("LL")}
                  </Text>
                }
              >
                {dayjs(article.publishedAt)
                  .locale(localization.locale)
                  .format("LL")}
              </Hydrated>
            </>
          )}
        </Kicker>
        <Title>{article.title}</Title>
        <Text size="xl">{article.lead}</Text>
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={
          authors.length > 0
            ? [
                {
                  label: localization.localize(
                    msg({
                      message: plural(
                        { count: authors.length },
                        {
                          one: "Author",
                          other: "Authors",
                        },
                      ),
                    }),
                  ),
                  value: <MemberLinks members={authors} />,
                },
              ]
            : []
        }
      >
        <RichText nodes={article.content.root.children} />
      </Reading>
      {articles.length > 0 && (
        <Section>
          <SectionHeading
            actions={
              <Text component={LocalizedLink} href="/articles" variant="meta">
                {localization.localize(msg({ message: "All" }))} →
              </Text>
            }
            title={localization.localize(msg({ message: "More articles" }))}
          />
          <SimpleGrid cols={3} spacing="xl" verticalSpacing="xl">
            {articles.map((other) => (
              <ArticleCard article={other} key={other.id} />
            ))}
          </SimpleGrid>
        </Section>
      )}
    </Theme>
  );
}
