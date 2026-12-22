import { upperFirst } from "es-toolkit/string";

import type { FormatRangeInput, FormatRangeOutput } from "./types";

export function formatRange({
  end,
  start,
}: FormatRangeInput): FormatRangeOutput {
  const format = "dddd, D MMMM, LT";

  const midnight = start.add(1, "day").startOf("day");

  const formatted =
    end.isAfter(midnight) || !end.isBefore(start.add(1, "day"))
      ? `${start.format(format)} – ${end.format(format)}`
      : `${start.format(format)}\u00a0–\u2060\u00a0${end.format("LT")}`;

  return { formatted: upperFirst(formatted) };
}
