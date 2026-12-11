import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { ListArticlesWidget } from "../../../../isomorphic/core/components/list-articles-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function ArticlesPageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listArticles.queryOptions({
      input: {
        author: queryParameters.author,
        page: queryParameters.page,
        query: queryParameters.query,
      },
    }),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listAuthors.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ListArticlesWidget
        author={queryParameters.author}
        page={queryParameters.page}
        query={queryParameters.query}
      />
    </HydrationBoundary>
  );
}
