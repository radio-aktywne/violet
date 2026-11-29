import { state } from "../../../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../../../bases/root";

export const list = orpcServerRootBase.core.articles.list.handler(
  async ({ errors, input }) => {
    const { data: listArticlesData } =
      await state.current.apis.peony.listArticles({ query: input });

    if (listArticlesData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listArticlesData;
  },
);
