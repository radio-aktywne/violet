import { Stack, Text, UnstyledButton } from "@mantine/core";
import { ListItem } from "@radio-aktywne/ui";

import type { ArticleItemInput } from "./types";

import { dayjs } from "../../../../../../common/dates/vars/dayjs";
import { Hydrated } from "../../../../../../isomorphic/generic/components/hydrated";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";

export function ArticleItem({ article }: ArticleItemInput) {
  const { localization } = useLocalization();

  return (
    <UnstyledButton
      component={LocalizedLink}
      href={`/articles/${article.slug}`}
    >
      <ListItem>
        <Stack gap="xs">
          <Text fw="bold">{article.title}</Text>
          {article.publishedAt && (
            <Hydrated
              fallback={
                <Text aria-hidden={true} opacity={0} size="sm">
                  {dayjs
                    .utc(article.publishedAt)
                    .locale(localization.locale)
                    .format("LL")}
                </Text>
              }
            >
              <Text size="sm">
                {dayjs(article.publishedAt)
                  .locale(localization.locale)
                  .format("LL")}
              </Text>
            </Hydrated>
          )}
        </Stack>
      </ListItem>
    </UnstyledButton>
  );
}
