"use client";

import type { ChangeEvent, FormEvent } from "react";

import { msg, plural } from "@lingui/core/macro";
import {
  Group,
  Select,
  SimpleGrid,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useDebouncedCallback } from "@mantine/hooks";
import {
  Kicker,
  Poster,
  Section,
  SectionHeading,
  Theme,
} from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { omitBy } from "es-toolkit/object";
import { isUndefined } from "es-toolkit/predicate";
import { useCallback, useEffect, useState } from "react";
import { TbSearch } from "react-icons/tb";

import type { ListArticlesWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { useDelocalizedPathname } from "../../../routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../routing/hooks/use-localized-router";
import { ArticleCard } from "../article-card";
import { Controls } from "./components/controls";
import { constants } from "./constants";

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

  const [search, setSearch] = useState(query ?? "");
  const [searched, setSearched] = useState(query);
  const [typed, setTyped] = useState(query);

  if (query !== searched) {
    setSearched(query);
    if (query !== typed) setSearch(query ?? "");
  }

  const applySearch = useDebouncedCallback((value: string) => {
    const query = value.trim() || undefined;

    setTyped(query);
    router.replace(getHref(author, query));
  }, constants.delay);

  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearch(event.currentTarget.value);
      applySearch(event.currentTarget.value);
    },
    [applySearch],
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      applySearch.flush();
    },
    [applySearch],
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
        <Group gap="md" grow>
          <form onSubmit={handleSubmit} role="search">
            <TextInput
              aria-label={localization.localize(
                msg({ message: "Search articles" }),
              )}
              leftSection={<TbSearch />}
              onChange={handleSearchChange}
              placeholder={localization.localize(
                msg({ message: "Search articles" }),
              )}
              value={search}
            />
          </form>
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
        </Group>
      </Poster>
      <Section>
        {count === 0 ? (
          <>
            <SectionHeading
              title={localization.localize(msg({ message: "No results" }))}
            />
            <Text size="xl">
              {query
                ? localization.localize(
                    msg({ message: `Nothing found for “${query}”` }),
                  )
                : author
                  ? localization.localize(msg({ message: "Nothing found" }))
                  : localization.localize(msg({ message: "No articles" }))}
            </Text>
            {(author || query) && (
              <Text component={LocalizedLink} href={path} variant="meta">
                {localization.localize(msg({ message: "Clear search" }))} →
              </Text>
            )}
          </>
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
