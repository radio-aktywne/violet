import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import type { PageViewInput } from "../../../../types";
import type { Schemas } from "./schemas";

import { isOrpcDefinedError } from "../../../../../common/orpc/lib/is-orpc-defined-error";
import { MemberWidget } from "../../../../../isomorphic/core/components/member-widget";
import { getOriginalRequestUrl } from "../../../../../server/generic/lib/get-original-request-url";
import { orpcServerSideQueryClient } from "../../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../../server/query/lib/get-query-client";
import { localizedPermanentRedirect } from "../../../../../server/routing/lib/localized-permanent-redirect";

export async function MembersSlugPageView({
  pathParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  const member = await (async () => {
    try {
      return await queryClient.fetchQuery(
        orpcServerSideQueryClient.core.getMemberBySlug.queryOptions({
          input: { slug: pathParameters.slug },
        }),
      );
    } catch (error) {
      if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") notFound();
      throw error;
    }
  })();

  if (member.slug !== pathParameters.slug)
    return await localizedPermanentRedirect({
      href: `/members/${member.slug}`,
    });

  const { originalRequestUrl } = await getOriginalRequestUrl();

  await Promise.all([
    queryClient.prefetchQuery(
      orpcServerSideQueryClient.core.listAlbums.queryOptions({
        input: { page: 1, reviewer: pathParameters.slug },
      }),
    ),
    queryClient.prefetchQuery(
      orpcServerSideQueryClient.core.listArticles.queryOptions({
        input: { author: pathParameters.slug, page: 1 },
      }),
    ),
    queryClient.prefetchQuery(
      orpcServerSideQueryClient.core.listShows.queryOptions({
        input: { host: pathParameters.slug },
      }),
    ),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MemberWidget slug={pathParameters.slug} url={originalRequestUrl} />
    </HydrationBoundary>
  );
}
