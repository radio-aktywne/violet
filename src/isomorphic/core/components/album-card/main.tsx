import { Text } from "@mantine/core";
import { Card } from "@radio-aktywne/ui";

import type { AlbumCardInput } from "./types";

import { LocalizedLink } from "../../../routing/components/localized-link";
import { AlbumCover } from "../album-cover";

export function AlbumCard({ album }: AlbumCardInput) {
  const cover = typeof album.cover === "object" ? album.cover : null;

  return (
    <Card
      component={LocalizedLink}
      cover={<AlbumCover image={cover} />}
      href={`/albums/${album.slug}`}
      kicker={<Text variant="meta">{album.artist}</Text>}
      size="lg"
      title={album.title}
    />
  );
}
