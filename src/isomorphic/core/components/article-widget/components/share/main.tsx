import { msg } from "@lingui/core/macro";
import { ActionIcon, Group, Stack, Text } from "@mantine/core";
import { useCallback } from "react";
import { TbBrandFacebook, TbBrandX, TbLink } from "react-icons/tb";

import type { ShareInput } from "./types";

import { createUrl } from "../../../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../../../localization/hooks/use-localization";
import { useNotifications } from "../../../../../notifications/hooks/use-notifications";

export function Share({ url }: ShareInput) {
  const { localization } = useLocalization();
  const { notifications } = useNotifications();

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(url);
    notifications.success({ message: msg({ message: "Link copied" }) });
  }, [notifications, url]);

  return (
    <Stack gap="sm">
      <Text variant="meta">
        {localization.localize(msg({ message: "Share" }))}
      </Text>
      <Group gap="sm">
        <ActionIcon
          aria-label="Facebook"
          component="a"
          href={
            createUrl({
              host: "www.facebook.com",
              path: "/sharer/sharer.php",
              query: { u: url },
              scheme: "https",
            }).url
          }
          rel="noreferrer"
          target="_blank"
          variant="outline"
        >
          <TbBrandFacebook />
        </ActionIcon>
        <ActionIcon
          aria-label="X"
          component="a"
          href={
            createUrl({
              host: "x.com",
              path: "/intent/post",
              query: { url: url },
              scheme: "https",
            }).url
          }
          rel="noreferrer"
          target="_blank"
          variant="outline"
        >
          <TbBrandX />
        </ActionIcon>
        <ActionIcon
          aria-label={localization.localize(msg({ message: "Copy link" }))}
          onClick={handleCopy}
          variant="outline"
        >
          <TbLink />
        </ActionIcon>
      </Group>
    </Stack>
  );
}
