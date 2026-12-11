import { Text } from "@mantine/core";
import { compact } from "es-toolkit/array";

import type { FormattedTextInput } from "./types";

import { constants } from "./constants";

export function FormattedText({ format, text }: FormattedTextInput) {
  const bold = (format & constants.formats.bold) !== 0;
  const italic = (format & constants.formats.italic) !== 0;
  const strikethrough = (format & constants.formats.strikethrough) !== 0;
  const underline = (format & constants.formats.underline) !== 0;

  const decorations = compact([
    underline && "underline",
    strikethrough && "line-through",
  ]);

  return (
    <Text
      fs={italic ? "italic" : undefined}
      fw={bold ? "bold" : undefined}
      inherit={true}
      span={true}
      td={decorations.length > 0 ? decorations.join(" ") : undefined}
    >
      {text}
    </Text>
  );
}
