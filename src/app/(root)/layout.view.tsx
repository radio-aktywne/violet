import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

import type { LayoutViewInput } from "../types";
import type { Schemas } from "./schemas";
import type { Keys } from "./types";

import { PageLayout } from "../../common/core/components/generic/page-layout";
import { FooterWidget } from "../../isomorphic/core/components/footer-widget";
import { BrandWidget } from "../../isomorphic/core/components/generic/brand-widget";
import { NavigationWidget } from "../../isomorphic/core/components/navigation-widget";
import { PlayerWidget } from "../../isomorphic/core/components/player-widget";
import { orpcServerSideQueryClient } from "../../server/orpc/vars/clients";
import { getQueryClient } from "../../server/query/lib/get-query-client";

export async function RootLayoutView({
  children,
}: LayoutViewInput<typeof Schemas.Path, Keys.Slots>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listSocials.queryOptions(),
  );

  return (
    <PageLayout
      brand={<BrandWidget />}
      dock={<PlayerWidget />}
      footer={
        <HydrationBoundary state={dehydrate(queryClient)}>
          <Suspense>
            <FooterWidget />
          </Suspense>
        </HydrationBoundary>
      }
      navigation={<NavigationWidget />}
    >
      {children}
    </PageLayout>
  );
}
