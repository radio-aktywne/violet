import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { ListShowsWidget } from "../../../../isomorphic/core/components/list-shows-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function ShowsPageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listShows.queryOptions({
      input: { host: queryParameters.host, query: queryParameters.query },
    }),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listHosts.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ListShowsWidget
        host={queryParameters.host}
        query={queryParameters.query}
      />
    </HydrationBoundary>
  );
}
