import { Center, Image } from "@mantine/core";
import { Cover } from "@radio-aktywne/ui";
import { TbMicrophone } from "react-icons/tb";

import type { ShowCoverInput } from "./types";

export function ShowCover({ image, ...input }: ShowCoverInput) {
  return (
    <Cover {...input}>
      {image ? (
        <Image alt={image.alt} src={`/api/images/${image.id}`} />
      ) : (
        <Center c="dark.4" fz="h1">
          <TbMicrophone />
        </Center>
      )}
    </Cover>
  );
}
