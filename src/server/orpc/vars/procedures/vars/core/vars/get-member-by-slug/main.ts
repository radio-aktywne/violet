import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const getMemberBySlug = orpcServerRootBase.core.getMemberBySlug.handler(
  async ({ errors, input }) => {
    const { data: currentMembersListData } =
      await state.current.apis.peony.listMembers({
        query: {
          joins: {
            shows: { limit: 0, where: { ended: { not_equals: true } } },
          },
          limit: 1,
          where: {
            _status: { equals: "published" },
            slug: { equals: input.slug },
          },
        },
      });

    if (currentMembersListData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const [currentMember] = currentMembersListData.docs;

    if (currentMember !== undefined) return currentMember;

    const { data: previousMembersListData } =
      await state.current.apis.peony.listMembers({
        query: {
          joins: {
            shows: { limit: 0, where: { ended: { not_equals: true } } },
          },
          limit: 1,
          where: {
            _status: { equals: "published" },
            previousSlugs: { equals: input.slug },
          },
        },
      });

    if (previousMembersListData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const [previousMember] = previousMembersListData.docs;

    if (previousMember !== undefined) return previousMember;

    throw errors.NOT_FOUND();
  },
);
