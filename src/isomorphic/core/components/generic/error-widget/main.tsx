"use client";

import { msg } from "@lingui/core/macro";
import { Stack, Text, Title } from "@mantine/core";
import { Kicker, Section } from "@radio-aktywne/ui";

import type { ErrorWidgetInput } from "./types";

import { useLocalization } from "../../../../localization/hooks/use-localization";
import classes from "./styles.module.css";

export function ErrorWidget({ message, reset }: ErrorWidgetInput) {
  const { localization } = useLocalization();

  return (
    <Section className={classes.section}>
      <Stack>
        <Kicker>{localization.localize(msg({ message: "Error" }))}</Kicker>
        <Title>
          {localization.localize(
            message ?? msg({ message: "Something went wrong" }),
          )}
        </Title>
        <Text size="xl">
          {localization.localize(
            msg({ message: "An unexpected error occurred" }),
          )}
        </Text>
        <Text component="button" onClick={reset} variant="meta">
          {localization.localize(msg({ message: "Retry" }))} →
        </Text>
      </Stack>
    </Section>
  );
}
