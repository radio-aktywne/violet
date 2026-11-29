import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import type { PageViewInput } from "../../../../types";
import type { Schemas } from "./schemas";

import { ArticleWidget } from "../../../../../client/core/components/article-widget";
import { isOrpcDefinedError } from "../../../../../common/orpc/lib/is-orpc-defined-error";
import { orpcServerSideQueryClient } from "../../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../../server/query/lib/get-query-client";
import { localizedPermanentRedirect } from "../../../../../server/routing/lib/localized-permanent-redirect";

export async function ArticlesSlugPageView({
  pathParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { queryClient } = getQueryClient();

  const article = await (async () => {
    try {
      return await queryClient.fetchQuery(
        orpcServerSideQueryClient.core.composites.getArticleBySlug.queryOptions(
          {
            input: { slug: pathParameters.slug },
          },
        ),
      );
    } catch (error) {
      if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") notFound();
      throw error;
    }
  })();

  if (article.slug !== pathParameters.slug)
    return await localizedPermanentRedirect({
      href: `/articles/${article.slug}`,
    });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ArticleWidget slug={pathParameters.slug} />
    </HydrationBoundary>
  );
}
