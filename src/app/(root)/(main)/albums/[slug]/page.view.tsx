import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import type { PageViewInput } from "../../../../types";
import type { Schemas } from "./schemas";

import { isOrpcDefinedError } from "../../../../../common/orpc/lib/is-orpc-defined-error";
import { AlbumWidget } from "../../../../../isomorphic/core/components/album-widget";
import { getOriginalRequestUrl } from "../../../../../server/generic/lib/get-original-request-url";
import { orpcServerSideQueryClient } from "../../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../../server/query/lib/get-query-client";
import { localizedPermanentRedirect } from "../../../../../server/routing/lib/localized-permanent-redirect";

export async function AlbumsSlugPageView({
  pathParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  const album = await (async () => {
    try {
      return await queryClient.fetchQuery(
        orpcServerSideQueryClient.core.getAlbumBySlug.queryOptions({
          input: { slug: pathParameters.slug },
        }),
      );
    } catch (error) {
      if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") notFound();
      throw error;
    }
  })();

  if (album.slug !== pathParameters.slug)
    return await localizedPermanentRedirect({
      href: `/albums/${album.slug}`,
    });

  const { originalRequestUrl } = await getOriginalRequestUrl();

  await queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listAlbums.queryOptions({
      input: { page: 1 },
    }),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AlbumWidget slug={pathParameters.slug} url={originalRequestUrl} />
    </HydrationBoundary>
  );
}
