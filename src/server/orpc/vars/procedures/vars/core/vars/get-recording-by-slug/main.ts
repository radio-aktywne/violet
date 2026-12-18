import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const getRecordingBySlug =
  orpcServerRootBase.core.getRecordingBySlug.handler(
    async ({ errors, input }) => {
      const { data: currentRecordingsListData } =
        await state.current.apis.peony.listRecordings({
          query: {
            limit: 1,
            where: {
              _status: { equals: "published" },
              slug: { equals: input.slug },
            },
          },
        });

      if (currentRecordingsListData === undefined)
        throw errors.INTERNAL_SERVER_ERROR();

      const [currentRecording] = currentRecordingsListData.docs;

      if (currentRecording !== undefined) return currentRecording;

      const { data: previousRecordingsListData } =
        await state.current.apis.peony.listRecordings({
          query: {
            limit: 1,
            where: {
              _status: { equals: "published" },
              previousSlugs: { equals: input.slug },
            },
          },
        });

      if (previousRecordingsListData === undefined)
        throw errors.INTERNAL_SERVER_ERROR();

      const [previousRecording] = previousRecordingsListData.docs;

      if (previousRecording !== undefined) return previousRecording;

      throw errors.NOT_FOUND();
    },
  );
