"use client";

import { msg } from "@lingui/core/macro";
import { Stack, Text, Title } from "@mantine/core";
import { Kicker, Section } from "@radio-aktywne/ui";

import type { NotFoundWidgetInput } from "./types";

import { useLocalization } from "../../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../../routing/components/localized-link";
import classes from "./styles.module.css";

export function NotFoundWidget({ message }: NotFoundWidgetInput) {
  const { localization } = useLocalization();

  return (
    <Section className={classes.section}>
      <Stack>
        <Kicker>{localization.localize(msg({ message: "Error 404" }))}</Kicker>
        <Title>
          {localization.localize(
            message ?? msg({ message: "There is no such page" }),
          )}
        </Title>
        <Text size="xl">
          {localization.localize(
            msg({ message: "This page doesn't exist or has been moved." }),
          )}
        </Text>
        <Text component={LocalizedLink} href="/" variant="meta">
          {localization.localize(msg({ message: "Home page" }))} →
        </Text>
      </Stack>
    </Section>
  );
}
