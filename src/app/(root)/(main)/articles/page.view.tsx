import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { ListArticlesWidget } from "../../../../client/core/components/list-articles-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function ArticlesPageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listArticles.queryOptions({
      input: { page: queryParameters.page },
    }),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ListArticlesWidget page={queryParameters.page} />
    </HydrationBoundary>
  );
}
