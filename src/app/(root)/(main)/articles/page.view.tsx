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

  const limit = 10 as const;
  const sort = "-createdAt" as const;

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.articles.list.queryOptions({
      input: { limit: limit, page: queryParameters.page, sort: sort },
    }),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ListArticlesWidget
        limit={limit}
        page={queryParameters.page}
        sort={sort}
      />
    </HydrationBoundary>
  );
}
