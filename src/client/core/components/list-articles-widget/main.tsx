"use client";

import { msg } from "@lingui/core/macro";
import { Stack, Text, Title } from "@mantine/core";
import { List } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";

import type { ListArticlesWidgetInput } from "./types";

import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { useDelocalizedPathname } from "../../../../isomorphic/routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../../isomorphic/routing/hooks/use-localized-router";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { ArticleItem } from "./components/article-item";
import { Controls } from "./components/controls";

export function ListArticlesWidget({
  limit,
  page,
  sort,
}: ListArticlesWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();
  const queryParameters = useSearchParams();

  const { localization } = useLocalization();

  const articlesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.articles.list.queryOptions({
      input: { limit: limit, page: page, sort: sort },
    }),
  );

  const maxPage = Math.max(1, articlesListQuery.data.totalPages);

  const getPageHref = useCallback(
    (page: number) => {
      const newQueryParameters = new URLSearchParams(queryParameters);

      if (page > 1) {
        newQueryParameters.set("page", `${page}`);
      } else {
        newQueryParameters.delete("page");
      }

      const queryString = newQueryParameters.toString();
      return path + (queryString ? `?${queryString}` : "");
    },
    [path, queryParameters],
  );

  useEffect(() => {
    if (page > maxPage) router.replace(getPageHref(maxPage));
  }, [getPageHref, maxPage, page, router]);

  const articles = articlesListQuery.data.docs;

  return (
    <Stack h="100%" w="100%">
      <Title ta="center">
        {localization.localize(msg({ message: "Articles" }))}
      </Title>
      {articlesListQuery.data.totalDocs === 0 ? (
        <Text py="sm" size="xs" ta="center">
          {localization.localize(msg({ message: "No articles" }))}
        </Text>
      ) : (
        <List style={{ overflowY: "auto" }}>
          {articles.map((article) => (
            <ArticleItem article={article} key={article.id} />
          ))}
        </List>
      )}
      {maxPage > 1 && (
        <Controls getPageHref={getPageHref} page={page} pages={maxPage} />
      )}
    </Stack>
  );
}
