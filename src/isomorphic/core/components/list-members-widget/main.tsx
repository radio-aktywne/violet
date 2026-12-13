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

import type { ListMembersWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { MemberCard } from "../member-card";

export function ListMembersWidget({}: ListMembersWidgetInput) {
  const { localization } = useLocalization();

  const membersListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listMembers.queryOptions(),
  );

  const [formerMembers, currentMembers] = partition(
    membersListQuery.data.docs,
    (member) => member.former ?? false,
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
                  one: "Currently · # person",
                  other: "Currently · # people",
                },
              ),
            }),
          )}
        </Kicker>
        <Title>{localization.localize(msg({ message: "Members" }))}</Title>
      </Poster>
      <Section>
        {currentMembers.length === 0 ? (
          <Text size="xl">
            {localization.localize(msg({ message: "No members" }))}
          </Text>
        ) : (
          <SimpleGrid cols={6} spacing="xl" verticalSpacing="xl">
            {currentMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </SimpleGrid>
        )}
      </Section>
      {formerMembers.length > 0 && (
        <Section>
          <SectionHeading
            title={localization.localize(msg({ message: "Former members" }))}
          />
          <SimpleGrid cols={4} spacing="xl" verticalSpacing="md">
            {formerMembers.map((member) => (
              <Text
                component={LocalizedLink}
                fw="bold"
                href={`/members/${member.slug}`}
                key={member.id}
                size="lg"
              >
                {member.name}
              </Text>
            ))}
          </SimpleGrid>
        </Section>
      )}
    </Theme>
  );
}
