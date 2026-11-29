import { Stack, Text } from "@mantine/core";
import { ListItem } from "@radio-aktywne/ui";

import type { ArticleItemInput } from "./types";

export function ArticleItem({ article }: ArticleItemInput) {
  return (
    <ListItem>
      <Stack gap="xs">
        <Text fw="bold">{article.title}</Text>
        <Text>{article.content}</Text>
      </Stack>
    </ListItem>
  );
}
