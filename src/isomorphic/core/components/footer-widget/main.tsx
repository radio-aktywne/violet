"use client";

import { ActionIcon, Box, Group, Text } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { FooterWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../client/orpc/vars/clients";
import classes from "./styles.module.css";

export function FooterWidget({}: FooterWidgetInput) {
  const socialsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listSocials.queryOptions(),
  );

  return (
    <Group justify="space-between">
      <Text variant="meta">Radio Aktywne</Text>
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
