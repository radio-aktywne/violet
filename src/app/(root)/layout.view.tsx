import type { LayoutViewInput } from "../types";
import type { Schemas } from "./schemas";
import type { Keys } from "./types";

import { PageLayout } from "../../common/core/components/generic/page-layout";
import { BrandWidget } from "../../isomorphic/core/components/generic/brand-widget";

export async function RootLayoutView({
  children,
}: LayoutViewInput<typeof Schemas.Path, Keys.Slots>) {
  return <PageLayout brand={<BrandWidget />}>{children}</PageLayout>;
}
