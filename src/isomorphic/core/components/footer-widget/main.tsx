"use client";

import { msg } from "@lingui/core/macro";
import { ActionIcon, Box, Group, Text } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { FooterWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import classes from "./styles.module.css";

export function FooterWidget({}: FooterWidgetInput) {
  const { localization } = useLocalization();

  const socialsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listSocials.queryOptions(),
  );

  return (
    <Group justify="space-between">
      <Text variant="meta">
        Radio Aktywne ·{" "}
        <Text
          component={LocalizedLink}
          href={`/about#${localization.localize(msg({ message: "contact" }))}`}
          inherit={true}
        >
          {localization.localize(msg({ message: "Contact" }))}
        </Text>
      </Text>
      <Group gap="xs">
        {(socialsListQuery.data.socials ?? []).map((social) => (
          <ActionIcon
            aria-label={social.name}
            component="a"
            href={social.url}
            key={social.url}
            rel="noreferrer"
            target="_blank"
          >
            <Box
              className={classes.box}
              style={{
                maskImage: `url(/api/images/${typeof social.icon === "object" ? social.icon.id : social.icon})`,
              }}
            />
          </ActionIcon>
        ))}
      </Group>
    </Group>
  );
}
