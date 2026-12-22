import type { FormatTimingInput, FormatTimingOutput } from "./types";

import { dayjs } from "../../../dates/vars/dayjs";

export function formatTiming({
  locale,
  timing,
}: FormatTimingInput): FormatTimingOutput {
  const start = dayjs.unix(timing.start).locale(locale);
  const end = dayjs.unix(timing.end).locale(locale);

  const format = "dd, D MMM, LT";

  const midnight = start.add(1, "day").startOf("day");

  const formatted =
    end.isAfter(midnight) || !end.isBefore(start.add(1, "day"))
      ? `${start.format(format)} – ${end.format(format)}`
      : `${start.format("LT")}\u00a0–\u2060\u00a0${end.format("LT")}`;

  return { formatted: formatted };
}
