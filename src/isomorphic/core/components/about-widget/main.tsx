"use client";

import { msg } from "@lingui/core/macro";
import { Box, SimpleGrid, Text, Title } from "@mantine/core";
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

import type { AboutWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { MemberCard } from "../member-card";
import { RichText } from "../rich-text";
import { Share } from "../share";
import { constants } from "./constants";
import classes from "./styles.module.css";

export function AboutWidget({ url }: AboutWidgetInput) {
  const { localization } = useLocalization();

  const aboutQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getAbout.queryOptions(),
  );

  const contactQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getContact.queryOptions(),
  );

  const albumsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listAlbums.queryOptions(),
  );

  const articlesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listArticles.queryOptions(),
  );

  const membersListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listMembers.queryOptions(),
  );

  const partnersListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listPartners.queryOptions(),
  );

  const recordingsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listRecordings.queryOptions(),
  );

  const showsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listShows.queryOptions(),
  );

  const content = aboutQuery.data.content;

  const emails = contactQuery.data.contact?.emails ?? [];
  const addresses = contactQuery.data.contact?.addresses ?? [];

  const albumsCount = albumsListQuery.data.totalDocs;

  const articlesCount = articlesListQuery.data.totalDocs;

  const currentMembers = membersListQuery.data.docs.filter(
    (member) => !(member.former ?? false),
  );
  const members = currentMembers.slice(0, constants.limits.cards.members);

  const partners = partnersListQuery.data.partners ?? [];

  const recordingsCount = recordingsListQuery.data.totalDocs;

  const currentShows = showsListQuery.data.docs.filter(
    (show) => !(show.ended ?? false),
  );

  const contacts = [
    ...emails.map((email) => ({
      label: email.label,
      value: (
        <Text component="a" href={`mailto:${email.email}`} inherit={true}>
          {email.email}
        </Text>
      ),
    })),
    ...addresses.map((address) => ({
      label: address.label,
      value: compact([
        address.street,
        address.details,
        `${address.postalCode} ${address.city}`,
        address.country,
      ]).join(", "),
    })),
  ];

  return (
    <>
      <Poster>
        <Kicker>Radio Aktywne</Kicker>
        <Title>{localization.localize(msg({ message: "About us" }))}</Title>
      </Poster>
      <Reading
        aside={<Share url={url} />}
        details={compact([
          currentShows.length > 0 && {
            label: localization.localize(msg({ message: "Shows" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-red" }}>
                <Text component={LocalizedLink} href="/shows" inherit={true}>
                  {currentShows.length}
                </Text>
              </Theme>
            ),
          },
          recordingsCount > 0 && {
            label: localization.localize(msg({ message: "Recordings" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-blue" }}>
                <Text
                  component={LocalizedLink}
                  href="/recordings"
                  inherit={true}
                >
                  {recordingsCount}
                </Text>
              </Theme>
            ),
          },
          albumsCount > 0 && {
            label: localization.localize(
              msg({ message: "Recommended albums" }),
            ),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-purple" }}>
                <Text component={LocalizedLink} href="/albums" inherit={true}>
                  {albumsCount}
                </Text>
              </Theme>
            ),
          },
          articlesCount > 0 && {
            label: localization.localize(msg({ message: "Articles" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-orange" }}>
                <Text component={LocalizedLink} href="/articles" inherit={true}>
                  {articlesCount}
                </Text>
              </Theme>
            ),
          },
          currentMembers.length > 0 && {
            label: localization.localize(msg({ message: "Members" })),
            value: (
              <Theme component="span" theme={{ primaryColor: "ra-pink" }}>
                <Text component={LocalizedLink} href="/members" inherit={true}>
                  {currentMembers.length}
                </Text>
              </Theme>
            ),
          },
        ])}
      >
        {content && <RichText nodes={content.root.children} />}
      </Reading>
      {members.length > 0 && (
        <Theme theme={{ primaryColor: "ra-pink" }}>
          <Section>
            <SectionHeading
              actions={
                <Text component={LocalizedLink} href="/members" variant="meta">
                  {localization.localize(
                    msg({ context: "members", message: "All" }),
                  )}{" "}
                  →
                </Text>
              }
              title={localization.localize(msg({ message: "Members" }))}
            />
            <SimpleGrid cols={6} spacing="xl" verticalSpacing="xl">
              {members.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </SimpleGrid>
          </Section>
        </Theme>
      )}
      {contacts.length > 0 && (
        <Section
          className={classes.contact}
          id={localization.localize(msg({ message: "contact" }))}
        >
          <SectionHeading
            title={localization.localize(msg({ message: "Contact" }))}
          />
          <Box className={classes.rows}>
            {contacts.map((contact, index) => (
              <Box className={classes.row} key={index}>
                <Text variant="meta">{contact.label}</Text>
                <Text fw="bold" size="xl">
                  {contact.value}
                </Text>
              </Box>
            ))}
          </Box>
        </Section>
      )}
      {partners.length > 0 && (
        <Section>
          <SectionHeading
            title={localization.localize(msg({ message: "Partners" }))}
          />
          <SimpleGrid cols={6} spacing="xl" verticalSpacing="xl">
            {partners.map((partner) => {
              if (typeof partner.logo !== "object") return null;

              const logo = (
                <Box
                  className={classes.logo}
                  component="span"
                  style={{
                    "--logo-ratio": `${(partner.logo.width ?? 1) / (partner.logo.height ?? 1)}`,
                    maskImage: `url(/api/images/${partner.logo.id})`,
                  }}
                />
              );

              return partner.url ? (
                <Text
                  aria-label={partner.name}
                  className={classes.partner}
                  component="a"
                  href={partner.url}
                  key={partner.name}
                  rel="noreferrer"
                  target="_blank"
                >
                  {logo}
                </Text>
              ) : (
                <Text
                  aria-label={partner.name}
                  className={classes.partner}
                  key={partner.name}
                  role="img"
                >
                  {logo}
                </Text>
              );
            })}
          </SimpleGrid>
        </Section>
      )}
    </>
  );
}
