import type { ListArticlesRequest } from "../../../../common/apis/peony/types";

type ListArticlesQuery = NonNullable<ListArticlesRequest["query"]>;

export type ListArticlesWidgetInput = {
  limit: number;
  page: number;
  sort: ListArticlesQuery["sort"];
};
