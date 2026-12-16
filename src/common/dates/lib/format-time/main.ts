import type { FormatTimeInput, FormatTimeOutput } from "./types";

import { dayjs } from "../../vars/dayjs";

export function formatTime({ time }: FormatTimeInput): FormatTimeOutput {
  const duration = dayjs.duration(time, "seconds");

  const formatted = duration.format(
    duration.asHours() >= 1 ? "H:mm:ss" : "m:ss",
  );

  return { formatted: formatted };
}
