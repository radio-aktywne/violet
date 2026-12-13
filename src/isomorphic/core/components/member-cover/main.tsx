import { Center, Image } from "@mantine/core";
import { Cover } from "@radio-aktywne/ui";
import { TbUser } from "react-icons/tb";

import type { MemberCoverInput } from "./types";

export function MemberCover({ image, ...input }: MemberCoverInput) {
  return (
    <Cover {...input}>
      {image ? (
        <Image alt={image.alt} src={`/api/images/${image.id}`} />
      ) : (
        <Center c="dark.4" fz="h1">
          <TbUser />
        </Center>
      )}
    </Cover>
  );
}
