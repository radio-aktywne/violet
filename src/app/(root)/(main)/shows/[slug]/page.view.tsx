import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import type { PageViewInput } from "../../../../types";
import type { Schemas } from "./schemas";

import { dayjs } from "../../../../../common/dates/vars/dayjs";
import { isOrpcDefinedError } from "../../../../../common/orpc/lib/is-orpc-defined-error";
import { ShowWidget } from "../../../../../isomorphic/core/components/show-widget";
import { getOriginalRequestUrl } from "../../../../../server/generic/lib/get-original-request-url";
import { orpcServerSideQueryClient } from "../../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../../server/query/lib/get-query-client";
import { localizedPermanentRedirect } from "../../../../../server/routing/lib/localized-permanent-redirect";

export async function ShowsSlugPageView({
  pathParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  const show = await (async () => {
    try {
      return await queryClient.fetchQuery(
        orpcServerSideQueryClient.core.getShowBySlug.queryOptions({
          input: { slug: pathParameters.slug },
        }),
      );
    } catch (error) {
      if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") notFound();
      throw error;
    }
  })();

  if (show.slug !== pathParameters.slug)
    return await localizedPermanentRedirect({
      href: `/shows/${show.slug}`,
    });

  const { originalRequestUrl } = await getOriginalRequestUrl();

  const now = dayjs();
  const schedule = {
    end: now.add(1, "month").toISOString(),
    start: now.toISOString(),
  };

  await Promise.all([
    queryClient.prefetchQuery(
      orpcServerSideQueryClient.core.listInstances.queryOptions({
        input: { end: schedule.end, show: show.id, start: schedule.start },
      }),
    ),
    queryClient.prefetchQuery(
      orpcServerSideQueryClient.core.listRecordings.queryOptions({
        input: { page: 1, show: pathParameters.slug },
      }),
    ),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ShowWidget
        schedule={schedule}
        slug={pathParameters.slug}
        url={originalRequestUrl}
      />
    </HydrationBoundary>
  );
}
