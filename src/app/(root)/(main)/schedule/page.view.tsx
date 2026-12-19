import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { ScheduleWidget } from "../../../../client/core/components/schedule-widget";
import { LoadingWidget } from "../../../../common/core/components/generic/loading-widget";
import { Hydrated } from "../../../../isomorphic/generic/components/hydrated";

export async function SchedulePageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  return (
    <Hydrated fallback={<LoadingWidget />}>
      <ScheduleWidget day={queryParameters.day} />
    </Hydrated>
  );
}
