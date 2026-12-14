"use client";

import { msg, plural } from "@lingui/core/macro";
import { Select, SimpleGrid, Text, Title } from "@mantine/core";
import { Kicker, Poster, Section, Theme } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { omitBy } from "es-toolkit/object";
import { isUndefined } from "es-toolkit/predicate";
import { useCallback, useEffect } from "react";

import type { ListAlbumsWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { useDelocalizedPathname } from "../../../routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../routing/hooks/use-localized-router";
import { AlbumCard } from "../album-card";
import { NoResults } from "../no-results";
import { Pager } from "../pager";
import { SearchInput } from "../search-input";

export function ListAlbumsWidget({
  page,
  query,
  reviewer,
}: ListAlbumsWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();

  const { localization } = useLocalization();

  const albumsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listAlbums.queryOptions({
      input: { page: page, query: query, reviewer: reviewer },
    }),
  );

  const reviewersListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listReviewers.queryOptions(),
  );

  const count = albumsListQuery.data.totalDocs;
  const pages = Math.max(1, albumsListQuery.data.totalPages);

  const getHref = useCallback(
    (reviewer?: string, query?: string, page?: number) =>
      createUrl({
        path: path,
        query: omitBy(
          { page: page, query: query, reviewer: reviewer },
          isUndefined,
        ),
      }).url,
    [path],
  );

  const getPageHref = useCallback(
    (page: number) => getHref(reviewer, query, page > 1 ? page : undefined),
    [getHref, query, reviewer],
  );

  useEffect(() => {
    if (page > pages) router.replace(getPageHref(pages));
  }, [getPageHref, page, pages, router]);

  const handleSearch = useCallback(
    (query?: string) => {
      router.replace(getHref(reviewer, query));
    },
    [getHref, reviewer, router],
  );

  const handleReviewerChange = useCallback(
    (reviewer: null | string) => {
      router.push(getHref(reviewer ?? undefined, query));
    },
    [getHref, query, router],
  );

  return (
    <Theme theme={{ primaryColor: "ra-purple" }}>
      <Poster>
        <Kicker>
          {localization.localize(
            msg({
              message: plural(count, {
                one: "Archive · # album",
                other: "Archive · # albums",
              }),
            }),
          )}
        </Kicker>
        <Title>{localization.localize(msg({ message: "Albums" }))}</Title>
        <SimpleGrid cols={2} spacing="md">
          <SearchInput
            label={localization.localize(msg({ message: "Search albums" }))}
            onSearch={handleSearch}
            query={query}
          />
          <Select
            aria-label={localization.localize(msg({ message: "Reviewer" }))}
            clearable={true}
            data={reviewersListQuery.data.docs.map((member) => ({
              label: member.name,
              value: member.slug,
            }))}
            defaultValue={reviewer}
            key={reviewer}
            onChange={handleReviewerChange}
            placeholder={localization.localize(
              msg({ message: "All reviewers" }),
            )}
            searchable={true}
          />
        </SimpleGrid>
      </Poster>
      <Section>
        {count === 0 ? (
          reviewer || query ? (
            <NoResults href={path} query={query} />
          ) : (
            <Text size="xl">
              {localization.localize(msg({ message: "No albums" }))}
            </Text>
          )
        ) : (
          <>
            <SimpleGrid cols={6} spacing="xl" verticalSpacing="xl">
              {albumsListQuery.data.docs.map((album) => (
                <AlbumCard album={album} key={album.id} />
              ))}
            </SimpleGrid>
            {pages > 1 && (
              <Pager getPageHref={getPageHref} page={page} pages={pages} />
            )}
          </>
        )}
      </Section>
    </Theme>
  );
}
