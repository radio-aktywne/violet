"use client";

import { msg, plural } from "@lingui/core/macro";
import { Select, SimpleGrid, Text, Title } from "@mantine/core";
import { Kicker, Poster, Section, Theme } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { omitBy } from "es-toolkit/object";
import { isUndefined } from "es-toolkit/predicate";
import { useCallback, useEffect } from "react";

import type { ListArticlesWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { useDelocalizedPathname } from "../../../routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../routing/hooks/use-localized-router";
import { ArticleCard } from "../article-card";
import { NoResults } from "../no-results";
import { SearchInput } from "../search-input";
import { Controls } from "./components/controls";

export function ListArticlesWidget({
  author,
  page,
  query,
}: ListArticlesWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();

  const { localization } = useLocalization();

  const articlesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listArticles.queryOptions({
      input: { author: author, page: page, query: query },
    }),
  );

  const authorsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listAuthors.queryOptions(),
  );

  const count = articlesListQuery.data.totalDocs;
  const pages = Math.max(1, articlesListQuery.data.totalPages);

  const getHref = useCallback(
    (author?: string, query?: string, page?: number) =>
      createUrl({
        path: path,
        query: omitBy(
          { author: author, page: page, query: query },
          isUndefined,
        ),
      }).url,
    [path],
  );

  const getPageHref = useCallback(
    (page: number) => getHref(author, query, page > 1 ? page : undefined),
    [author, getHref, query],
  );

  useEffect(() => {
    if (page > pages) router.replace(getPageHref(pages));
  }, [getPageHref, page, pages, router]);

  const handleSearch = useCallback(
    (query?: string) => {
      router.replace(getHref(author, query));
    },
    [author, getHref, router],
  );

  const handleAuthorChange = useCallback(
    (author: null | string) => {
      router.push(getHref(author ?? undefined, query));
    },
    [getHref, query, router],
  );

  return (
    <Theme theme={{ primaryColor: "ra-orange" }}>
      <Poster>
        <Kicker>
          {localization.localize(
            msg({
              message: plural(count, {
                one: "Archive · # article",
                other: "Archive · # articles",
              }),
            }),
          )}
        </Kicker>
        <Title>{localization.localize(msg({ message: "Articles" }))}</Title>
        <SimpleGrid cols={2} spacing="md">
          <SearchInput
            label={localization.localize(msg({ message: "Search articles" }))}
            onSearch={handleSearch}
            query={query}
          />
          <Select
            aria-label={localization.localize(msg({ message: "Author" }))}
            clearable={true}
            data={authorsListQuery.data.docs.map((member) => ({
              label: member.name,
              value: member.slug,
            }))}
            defaultValue={author}
            key={author}
            onChange={handleAuthorChange}
            placeholder={localization.localize(msg({ message: "All authors" }))}
            searchable={true}
          />
        </SimpleGrid>
      </Poster>
      <Section>
        {count === 0 ? (
          author || query ? (
            <NoResults href={path} query={query} />
          ) : (
            <Text size="xl">
              {localization.localize(msg({ message: "No articles" }))}
            </Text>
          )
        ) : (
          <>
            <SimpleGrid cols={3} spacing="xl" verticalSpacing="xl">
              {articlesListQuery.data.docs.map((article) => (
                <ArticleCard article={article} key={article.id} />
              ))}
            </SimpleGrid>
            {pages > 1 && (
              <Controls getPageHref={getPageHref} page={page} pages={pages} />
            )}
          </>
        )}
      </Section>
    </Theme>
  );
}
