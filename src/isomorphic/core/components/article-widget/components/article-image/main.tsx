import { Image, Stack, Text } from "@mantine/core";

import type { ArticleImageInput } from "./types";

export function ArticleImage({ caption, image }: ArticleImageInput) {
  return (
    <Stack component="figure" gap="sm" m={0}>
      <Image
        alt={image.alt}
        h="auto"
        height={image.height ?? undefined}
        src={`/api/images/${image.id}`}
        width={image.width ?? undefined}
      />
      {caption && (
        <Text component="figcaption" variant="meta">
          {caption}
        </Text>
      )}
    </Stack>
  );
}
