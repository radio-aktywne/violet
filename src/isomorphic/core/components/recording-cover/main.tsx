import { Center, Image } from "@mantine/core";
import { Cover } from "@radio-aktywne/ui";
import { TbHeadphones } from "react-icons/tb";

import type { RecordingCoverInput } from "./types";

export function RecordingCover({ image, ...input }: RecordingCoverInput) {
  return (
    <Cover {...input}>
      {image ? (
        <Image alt={image.alt} src={`/api/images/${image.id}`} />
      ) : (
        <Center c="dark.4" fz="h1">
          <TbHeadphones />
        </Center>
      )}
    </Cover>
  );
}
