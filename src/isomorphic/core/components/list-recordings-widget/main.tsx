"use client";

import { msg, plural } from "@lingui/core/macro";
import { Divider, Select, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { Kicker, Poster, Section, Theme } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { omitBy } from "es-toolkit/object";
import { isUndefined } from "es-toolkit/predicate";
import { Fragment, useCallback, useEffect } from "react";

import type { ListRecordingsWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { useDelocalizedPathname } from "../../../routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../routing/hooks/use-localized-router";
import { NoResults } from "../no-results";
import { Pager } from "../pager";
import { RecordingCard } from "../recording-card";
import { SearchInput } from "../search-input";

export function ListRecordingsWidget({
  page,
  query,
  show,
}: ListRecordingsWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();

  const { localization } = useLocalization();

  const recordingsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listRecordings.queryOptions({
      input: { page: page, query: query, show: show },
    }),
  );

  const recordedShowsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listRecordedShows.queryOptions(),
  );

  const count = recordingsListQuery.data.totalDocs;
  const pages = Math.max(1, recordingsListQuery.data.totalPages);

  const getHref = useCallback(
    (show?: string, query?: string, page?: number) =>
      createUrl({
        path: path,
        query: omitBy({ page: page, query: query, show: show }, isUndefined),
      }).url,
    [path],
  );

  const getPageHref = useCallback(
    (page: number) => getHref(show, query, page > 1 ? page : undefined),
    [getHref, query, show],
  );

  useEffect(() => {
    if (page > pages) router.replace(getPageHref(pages));
  }, [getPageHref, page, pages, router]);

  const handleSearch = useCallback(
    (query?: string) => {
      router.replace(getHref(show, query));
    },
    [getHref, router, show],
  );

  const handleShowChange = useCallback(
    (show: null | string) => {
      router.push(getHref(show ?? undefined, query));
    },
    [getHref, query, router],
  );

  return (
    <Theme theme={{ primaryColor: "ra-blue" }}>
      <Poster>
        <Kicker>
          {localization.localize(
            msg({
              message: plural(count, {
                one: "Archive · # recording",
                other: "Archive · # recordings",
              }),
            }),
          )}
        </Kicker>
        <Title>{localization.localize(msg({ message: "Recordings" }))}</Title>
        <SimpleGrid cols={2} spacing="md">
          <SearchInput
            label={localization.localize(msg({ message: "Search recordings" }))}
            onSearch={handleSearch}
            query={query}
          />
          <Select
            aria-label={localization.localize(msg({ message: "Show" }))}
            clearable={true}
            data={recordedShowsListQuery.data.docs.map((show) => ({
              label: show.title ?? show.slug,
              value: show.slug,
            }))}
            defaultValue={show}
            key={show}
            onChange={handleShowChange}
            placeholder={localization.localize(msg({ message: "All shows" }))}
            searchable={true}
          />
        </SimpleGrid>
      </Poster>
      <Section>
        {count === 0 ? (
          show || query ? (
            <NoResults href={path} query={query} />
          ) : (
            <Text size="xl">
              {localization.localize(msg({ message: "No recordings" }))}
            </Text>
          )
        ) : (
          <>
            <Stack gap="lg">
              {recordingsListQuery.data.docs.map((recording, index) => (
                <Fragment key={recording.id}>
                  {index > 0 && <Divider variant="strong" />}
                  <RecordingCard recording={recording} />
                </Fragment>
              ))}
            </Stack>
            {pages > 1 && (
              <Pager getPageHref={getPageHref} page={page} pages={pages} />
            )}
          </>
        )}
      </Section>
    </Theme>
  );
}
