import { Stack, Text, UnstyledButton } from "@mantine/core";
import { ListItem } from "@radio-aktywne/ui";

import type { ArticleItemInput } from "./types";

import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";

export function ArticleItem({ article }: ArticleItemInput) {
  return (
    <UnstyledButton
      component={LocalizedLink}
      href={`/articles/${article.slug}`}
    >
      <ListItem>
        <Stack gap="xs">
          <Text fw="bold">{article.title}</Text>
          <Text>{article.content}</Text>
        </Stack>
      </ListItem>
    </UnstyledButton>
  );
}
