"use client";

import { Stack, Text, Title } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { ArticleWidgetInput } from "./types";

import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";

export function ArticleWidget({ slug }: ArticleWidgetInput) {
  const articleQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.composites.getArticleBySlug.queryOptions({
      input: { slug: slug },
    }),
  );

  const article = articleQuery.data;

  return (
    <Stack h="100%" w="100%">
      <Title ta="center">{article.title}</Title>
      <Text>{article.content}</Text>
    </Stack>
  );
}
