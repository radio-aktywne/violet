import { call } from "@orpc/server";

import { orpcServerRootBase } from "../../../../../../../bases/root";
import { articles } from "../../../articles";

export const getArticleBySlug =
  orpcServerRootBase.core.composites.getArticleBySlug.handler(
    async ({ errors, input }) => {
      const currentArticlesList = await call(articles.list, {
        limit: 1,
        where: { slug: { equals: input.slug } },
      });

      const [currentArticle] = currentArticlesList.docs;

      if (currentArticle !== undefined) return currentArticle;

      const previousArticlesList = await call(articles.list, {
        limit: 1,
        where: { previousSlugs: { equals: input.slug } },
      });

      const [previousArticle] = previousArticlesList.docs;

      if (previousArticle !== undefined) return previousArticle;

      throw errors.NOT_FOUND();
    },
  );
