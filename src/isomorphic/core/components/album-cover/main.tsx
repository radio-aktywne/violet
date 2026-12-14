import { Center, Image } from "@mantine/core";
import { Cover } from "@radio-aktywne/ui";
import { TbDisc } from "react-icons/tb";

import type { AlbumCoverInput } from "./types";

export function AlbumCover({ image, ...input }: AlbumCoverInput) {
  return (
    <Cover {...input}>
      {image ? (
        <Image alt={image.alt} src={`/api/images/${image.id}`} />
      ) : (
        <Center c="dark.4" fz="h1">
          <TbDisc />
        </Center>
      )}
    </Cover>
  );
}
