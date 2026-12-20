import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import type { PageViewInput } from "../../../../types";
import type { Schemas } from "./schemas";

import { isOrpcDefinedError } from "../../../../../common/orpc/lib/is-orpc-defined-error";
import { RecordingWidget } from "../../../../../isomorphic/core/components/recording-widget";
import { getOriginalRequestUrl } from "../../../../../server/generic/lib/get-original-request-url";
import { orpcServerSideQueryClient } from "../../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../../server/query/lib/get-query-client";
import { localizedPermanentRedirect } from "../../../../../server/routing/lib/localized-permanent-redirect";

export async function RecordingsSlugPageView({
  pathParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  const recording = await (async () => {
    try {
      return await queryClient.fetchQuery(
        orpcServerSideQueryClient.core.getRecordingBySlug.queryOptions({
          input: { slug: pathParameters.slug },
        }),
      );
    } catch (error) {
      if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") notFound();
      throw error;
    }
  })();

  if (recording.slug !== pathParameters.slug)
    return await localizedPermanentRedirect({
      href: `/recordings/${recording.slug}`,
    });

  const { originalRequestUrl } = await getOriginalRequestUrl();

  const show = typeof recording.show === "object" ? recording.show : null;

  await queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listRecordings.queryOptions({
      input: { page: 1, show: show?.slug },
    }),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <RecordingWidget slug={pathParameters.slug} url={originalRequestUrl} />
    </HydrationBoundary>
  );
}
