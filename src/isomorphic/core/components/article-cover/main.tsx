import { Center, Image } from "@mantine/core";
import { Cover } from "@radio-aktywne/ui";
import { TbNews } from "react-icons/tb";

import type { ArticleCoverInput } from "./types";

export function ArticleCover({ image, ...input }: ArticleCoverInput) {
  return (
    <Cover ratio={3 / 2} {...input}>
      {image ? (
        <Image alt={image.alt} src={`/api/images/${image.id}`} />
      ) : (
        <Center c="dark.4" fz="h1">
          <TbNews />
        </Center>
      )}
    </Cover>
  );
}
