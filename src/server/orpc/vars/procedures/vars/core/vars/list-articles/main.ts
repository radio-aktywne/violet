import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listArticles = orpcServerRootBase.core.listArticles.handler(
  async ({ errors, input }) => {
    const { data: listArticlesData } =
      await state.current.apis.peony.listArticles({
        query: {
          limit: 9,
          page: input?.page,
          sort: "-publishedAt",
          where: {
            _status: { equals: "published" },
            ...(input?.author
              ? { "authors.slug": { equals: input.author } }
              : {}),
            ...(input?.query ? { title: { like: input.query } } : {}),
          },
        },
      });

    if (listArticlesData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listArticlesData;
  },
);
