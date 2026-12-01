import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const getArticleBySlug =
  orpcServerRootBase.core.getArticleBySlug.handler(
    async ({ errors, input }) => {
      const { data: currentArticlesListData } =
        await state.current.apis.peony.listArticles({
          query: {
            limit: 1,
            where: {
              _status: { equals: "published" },
              slug: { equals: input.slug },
            },
          },
        });

      if (currentArticlesListData === undefined)
        throw errors.INTERNAL_SERVER_ERROR();

      const [currentArticle] = currentArticlesListData.docs;

      if (currentArticle !== undefined) return currentArticle;

      const { data: previousArticlesListData } =
        await state.current.apis.peony.listArticles({
          query: {
            limit: 1,
            where: {
              _status: { equals: "published" },
              previousSlugs: { equals: input.slug },
            },
          },
        });

      if (previousArticlesListData === undefined)
        throw errors.INTERNAL_SERVER_ERROR();

      const [previousArticle] = previousArticlesListData.docs;

      if (previousArticle !== undefined) return previousArticle;

      throw errors.NOT_FOUND();
    },
  );
