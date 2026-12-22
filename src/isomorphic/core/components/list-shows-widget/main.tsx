"use client";

import { msg, plural } from "@lingui/core/macro";
import { Select, SimpleGrid, Text, Title } from "@mantine/core";
import {
  Kicker,
  Poster,
  Section,
  SectionHeading,
  Theme,
} from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { partition } from "es-toolkit/array";
import { omitBy } from "es-toolkit/object";
import { isUndefined } from "es-toolkit/predicate";
import { useCallback } from "react";

import type { ListShowsWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { useDelocalizedPathname } from "../../../routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../routing/hooks/use-localized-router";
import { LinkGrid } from "../link-grid";
import { NoResults } from "../no-results";
import { SearchInput } from "../search-input";
import { ShowCard } from "../show-card";

export function ListShowsWidget({ host, query }: ListShowsWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();

  const { localization } = useLocalization();

  const showsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listShows.queryOptions({
      input: { host: host, query: query },
    }),
  );

  const hostsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listHosts.queryOptions(),
  );

  const [endedShows, currentShows] = partition(
    showsListQuery.data.docs,
    (show) => show.ended ?? false,
  );

  const getHref = useCallback(
    (host?: string, query?: string) =>
      createUrl({
        path: path,
        query: omitBy({ host: host, query: query }, isUndefined),
      }).url,
    [path],
  );

  const handleSearch = useCallback(
    (query?: string) => {
      router.replace(getHref(host, query));
    },
    [getHref, host, router],
  );

  const handleHostChange = useCallback(
    (host: null | string) => {
      router.push(getHref(host ?? undefined, query));
    },
    [getHref, query, router],
  );

  return (
    <Theme theme={{ primaryColor: "ra-red" }}>
      <Poster>
        <Kicker>
          {localization.localize(
            msg({
              message: plural(
                { count: currentShows.length },
                {
                  one: "Currently · # show",
                  other: "Currently · # shows",
                },
              ),
            }),
          )}
        </Kicker>
        <Title>{localization.localize(msg({ message: "Shows" }))}</Title>
        <SimpleGrid cols={2} spacing="md">
          <SearchInput
            label={localization.localize(msg({ message: "Search shows" }))}
            onSearch={handleSearch}
            query={query}
          />
          <Select
            aria-label={localization.localize(msg({ message: "Host" }))}
            clearable={true}
            data={hostsListQuery.data.docs.map((member) => ({
              label: member.name,
              value: member.slug,
            }))}
            defaultValue={host}
            key={host}
            onChange={handleHostChange}
            placeholder={localization.localize(msg({ message: "All hosts" }))}
            searchable={true}
          />
        </SimpleGrid>
      </Poster>
      {showsListQuery.data.docs.length === 0 ? (
        <Section>
          {host || query ? (
            <NoResults href={path} query={query} />
          ) : (
            <Text size="xl">
              {localization.localize(msg({ message: "No shows" }))}
            </Text>
          )}
        </Section>
      ) : (
        <>
          {currentShows.length > 0 && (
            <Section>
              <SimpleGrid cols={4} spacing="xl" verticalSpacing="xl">
                {currentShows.map((show) => (
                  <ShowCard key={show.id} show={show} />
                ))}
              </SimpleGrid>
            </Section>
          )}
          {endedShows.length > 0 && (
            <Section>
              <SectionHeading
                title={localization.localize(msg({ message: "Ended shows" }))}
              />
              <LinkGrid
                links={endedShows.map((show) => ({
                  href: `/shows/${show.slug}`,
                  label: show.title ?? show.slug,
                }))}
              />
            </Section>
          )}
        </>
      )}
    </Theme>
  );
}
