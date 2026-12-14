"use client";

import { msg, plural } from "@lingui/core/macro";
import { SimpleGrid, Text, Title } from "@mantine/core";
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

import type { ListMembersWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { useDelocalizedPathname } from "../../../routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../routing/hooks/use-localized-router";
import { LinkGrid } from "../link-grid";
import { MemberCard } from "../member-card";
import { NoResults } from "../no-results";
import { SearchInput } from "../search-input";

export function ListMembersWidget({ query }: ListMembersWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();

  const { localization } = useLocalization();

  const membersListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listMembers.queryOptions({
      input: { query: query },
    }),
  );

  const [formerMembers, currentMembers] = partition(
    membersListQuery.data.docs,
    (member) => member.former ?? false,
  );

  const getHref = useCallback(
    (query?: string) =>
      createUrl({ path: path, query: omitBy({ query: query }, isUndefined) })
        .url,
    [path],
  );

  const handleSearch = useCallback(
    (query?: string) => {
      router.replace(getHref(query));
    },
    [getHref, router],
  );

  return (
    <Theme theme={{ primaryColor: "ra-pink" }}>
      <Poster>
        <Kicker>
          {localization.localize(
            msg({
              message: plural(
                { count: currentMembers.length },
                {
                  one: "Currently · # member",
                  other: "Currently · # members",
                },
              ),
            }),
          )}
        </Kicker>
        <Title>{localization.localize(msg({ message: "Members" }))}</Title>
        <SimpleGrid cols={2} spacing="md">
          <SearchInput
            label={localization.localize(msg({ message: "Search members" }))}
            onSearch={handleSearch}
            query={query}
          />
        </SimpleGrid>
      </Poster>
      {membersListQuery.data.docs.length === 0 ? (
        <Section>
          {query ? (
            <NoResults href={path} query={query} />
          ) : (
            <Text size="xl">
              {localization.localize(msg({ message: "No members" }))}
            </Text>
          )}
        </Section>
      ) : (
        <>
          {currentMembers.length > 0 && (
            <Section>
              <SimpleGrid cols={6} spacing="xl" verticalSpacing="xl">
                {currentMembers.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </SimpleGrid>
            </Section>
          )}
          {formerMembers.length > 0 && (
            <Section>
              <SectionHeading
                title={localization.localize(
                  msg({ message: "Former members" }),
                )}
              />
              <LinkGrid
                links={formerMembers.map((member) => ({
                  href: `/members/${member.slug}`,
                  label: member.name,
                }))}
              />
            </Section>
          )}
        </>
      )}
    </Theme>
  );
}
