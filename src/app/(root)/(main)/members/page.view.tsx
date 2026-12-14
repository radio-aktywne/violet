import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { ListMembersWidget } from "../../../../isomorphic/core/components/list-members-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function MembersPageView({}: PageViewInput<
  typeof Schemas.Path,
  typeof Schemas.Query
>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listMembers.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ListMembersWidget />
    </HydrationBoundary>
  );
}
