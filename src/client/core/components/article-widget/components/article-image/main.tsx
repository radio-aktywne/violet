import { Image } from "@mantine/core";

import type { ArticleImageInput } from "./types";

export function ArticleImage({ image }: ArticleImageInput) {
  return (
    <Image
      alt={image.alt}
      h="auto"
      height={image.height ?? undefined}
      src={`/api/images/${image.id}`}
      width={image.width ?? undefined}
    />
  );
}
