import type { ShowReference } from "../../../../common/apis/peony/types";

export type ShowLinksInput = {
  href?: string;
  limit?: number;
  shows: ShowReference[];
};
