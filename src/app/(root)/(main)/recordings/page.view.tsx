import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { ListRecordingsWidget } from "../../../../isomorphic/core/components/list-recordings-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function RecordingsPageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listRecordings.queryOptions({
      input: {
        page: queryParameters.page,
        query: queryParameters.query,
        show: queryParameters.show,
      },
    }),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listRecordedShows.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ListRecordingsWidget
        page={queryParameters.page}
        query={queryParameters.query}
        show={queryParameters.show}
      />
    </HydrationBoundary>
  );
}
