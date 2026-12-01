import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listArticles = orpcServerRootBase.core.listArticles.handler(
  async ({ errors, input }) => {
    const { data: listArticlesData } =
      await state.current.apis.peony.listArticles({
        query: {
          limit: 10,
          page: input.page,
          sort: "-publishedAt",
          where: { _status: { equals: "published" } },
        },
      });

    if (listArticlesData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listArticlesData;
  },
);
