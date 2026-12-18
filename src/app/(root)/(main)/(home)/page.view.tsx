import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { HomeWidget } from "../../../../isomorphic/core/components/home-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function HomePageView({}: PageViewInput<
  typeof Schemas.Path,
  typeof Schemas.Query
>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listAlbums.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listArticles.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listRecordings.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomeWidget />
    </HydrationBoundary>
  );
}
