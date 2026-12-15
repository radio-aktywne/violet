import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listMembers = orpcServerRootBase.core.listMembers.handler(
  async ({ errors, input }) => {
    const { data: listMembersData } =
      await state.current.apis.peony.listMembers({
        query: {
          limit: 0,
          where: {
            _status: { equals: "published" },
            ...(input?.query ? { name: { like: input.query } } : {}),
          },
        },
      });

    if (listMembersData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listMembersData;
  },
);
