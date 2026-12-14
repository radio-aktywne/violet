import { SimpleGrid, Text } from "@mantine/core";

import type { LinkGridInput } from "./types";

import { LocalizedLink } from "../../../routing/components/localized-link";

export function LinkGrid({ links }: LinkGridInput) {
  return (
    <SimpleGrid cols={4} spacing="xl" verticalSpacing="md">
      {links.map((link) => (
        <Text
          component={LocalizedLink}
          fw="bold"
          href={link.href}
          key={link.href}
          size="lg"
        >
          {link.label}
        </Text>
      ))}
    </SimpleGrid>
  );
}
