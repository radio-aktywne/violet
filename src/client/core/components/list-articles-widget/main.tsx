"use client";

import { msg, plural } from "@lingui/core/macro";
import { Stack, Text, Title } from "@mantine/core";
import { List } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { ListArticlesWidgetInput } from "./types";

import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { ArticleItem } from "./components/article-item";

export function ListArticlesWidget({ limit, sort }: ListArticlesWidgetInput) {
  const { localization } = useLocalization();

  const articlesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.articles.list.queryOptions({
      input: { limit: limit, sort: sort },
    }),
  );

  const articles = articlesListQuery.data.docs;
  const remaining = articlesListQuery.data.totalDocs - articles.length;

  return (
    <Stack h="100%" w="100%">
      <Title ta="center">
        {localization.localize(msg({ message: "Articles" }))}
      </Title>
      {articles.length === 0 ? (
        <Text py="sm" size="xs" ta="center">
          {localization.localize(msg({ message: "No articles" }))}
        </Text>
      ) : (
        <>
          <List style={{ overflowY: "auto" }}>
            {articles.map((article) => (
              <ArticleItem article={article} key={article.id} />
            ))}
          </List>
          {remaining > 0 && (
            <Text c="dimmed" size="xs" ta="center">
              {localization.localize(
                msg({
                  message: plural(remaining, { other: "...and # more." }),
                }),
              )}
            </Text>
          )}
        </>
      )}
    </Stack>
  );
}
