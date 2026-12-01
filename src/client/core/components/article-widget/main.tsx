"use client";

import { Stack, Text, Title } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { ArticleWidgetInput } from "./types";

import { dayjs } from "../../../../common/dates/vars/dayjs";
import { Hydrated } from "../../../../isomorphic/generic/components/hydrated";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { ArticleContent } from "./components/article-content";
import { ArticleImage } from "./components/article-image";

export function ArticleWidget({ slug }: ArticleWidgetInput) {
  const { localization } = useLocalization();

  const articleQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getArticleBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const article = articleQuery.data;

  return (
    <Stack h="100%" w="100%">
      <Title ta="center">{article.title}</Title>
      {article.publishedAt && (
        <Hydrated
          fallback={
            <Text aria-hidden={true} opacity={0} size="sm" ta="center">
              {dayjs
                .utc(article.publishedAt)
                .locale(localization.locale)
                .format("LL")}
            </Text>
          }
        >
          <Text size="sm" ta="center">
            {dayjs(article.publishedAt)
              .locale(localization.locale)
              .format("LL")}
          </Text>
        </Hydrated>
      )}
      {typeof article.cover === "object" && article.cover && (
        <ArticleImage image={article.cover} />
      )}
      <ArticleContent nodes={article.content.root.children} />
    </Stack>
  );
}
