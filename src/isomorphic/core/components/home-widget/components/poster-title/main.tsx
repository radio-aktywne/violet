import type { MouseEvent } from "react";

import { Title, Tooltip } from "@mantine/core";
import { useCallback, useState } from "react";

import type { PosterTitleInput } from "./types";

export function PosterTitle({ children }: PosterTitleInput) {
  const [opened, setOpened] = useState(false);

  const handleEnter = useCallback((event: MouseEvent<HTMLElement>) => {
    const { clientHeight, scrollHeight } = event.currentTarget;
    setOpened(scrollHeight >= 2 * clientHeight);
  }, []);

  const handleLeave = useCallback(() => {
    setOpened(false);
  }, []);

  return (
    <Tooltip label={children} opened={opened}>
      <Title
        lineClamp={1}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {children}
      </Title>
    </Tooltip>
  );
}
