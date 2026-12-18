import type { Recording } from "../../../../common/apis/peony/types";

export type RecordingPlayButtonInput = {
  labeled?: boolean;
  recording: Recording;
};
