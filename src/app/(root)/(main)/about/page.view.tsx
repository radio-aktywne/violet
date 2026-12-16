import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { AboutWidget } from "../../../../isomorphic/core/components/about-widget";
import { getOriginalRequestUrl } from "../../../../server/generic/lib/get-original-request-url";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function AboutPageView({}: PageViewInput<
  typeof Schemas.Path,
  typeof Schemas.Query
>) {
  const { queryClient } = getQueryClient();

  const { originalRequestUrl } = await getOriginalRequestUrl();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.getAbout.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.getContact.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listAlbums.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listArticles.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listMembers.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listPartners.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listRecordings.queryOptions(),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listShows.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AboutWidget url={originalRequestUrl} />
    </HydrationBoundary>
  );
}
