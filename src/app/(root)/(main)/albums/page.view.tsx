import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { ListAlbumsWidget } from "../../../../isomorphic/core/components/list-albums-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function AlbumsPageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listAlbums.queryOptions({
      input: {
        page: queryParameters.page,
        query: queryParameters.query,
        reviewer: queryParameters.reviewer,
      },
    }),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listReviewers.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ListAlbumsWidget
        page={queryParameters.page}
        query={queryParameters.query}
        reviewer={queryParameters.reviewer}
      />
    </HydrationBoundary>
  );
}
