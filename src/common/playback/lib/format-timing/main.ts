import type { FormatTimingInput, FormatTimingOutput } from "./types";

import { dayjs } from "../../../dates/vars/dayjs";

export function formatTiming({
  locale,
  timing,
}: FormatTimingInput): FormatTimingOutput {
  const start = dayjs.unix(timing.start).locale(locale);
  const end = dayjs.unix(timing.end).locale(locale);

  const format = end.isSame(start, "day") ? "LT" : "dd LT";

  const formatted = `${start.format(format)} – ${end.format(format)}`;

  return { formatted: formatted };
}
