import { msg } from "@lingui/core/macro";
import { Text } from "@mantine/core";
import { SectionHeading } from "@radio-aktywne/ui";

import type { NoResultsInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";

export function NoResults({ href, query }: NoResultsInput) {
  const { localization } = useLocalization();

  return (
    <>
      <SectionHeading
        title={localization.localize(msg({ message: "No results" }))}
      />
      <Text size="xl">
        {query
          ? localization.localize(
              msg({ message: `Nothing found for “${query}”` }),
            )
          : localization.localize(msg({ message: "Nothing found" }))}
      </Text>
      <Text component={LocalizedLink} href={href} variant="meta">
        {localization.localize(msg({ message: "Clear search" }))} →
      </Text>
    </>
  );
}
