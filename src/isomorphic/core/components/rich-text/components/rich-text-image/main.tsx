import { Image, Stack, Text } from "@mantine/core";

import type { RichTextImageInput } from "./types";

export function RichTextImage({ caption, image }: RichTextImageInput) {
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
