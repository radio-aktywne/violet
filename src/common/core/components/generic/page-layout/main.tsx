import { Notifications } from "@mantine/notifications";
import { Frame } from "@radio-aktywne/ui";

import type { PageLayoutInput } from "./types";

export function PageLayout({
  brand,
  children,
  dock,
  footer,
  navigation,
}: PageLayoutInput) {
  return (
    <>
      <Notifications />
      <Frame
        brand={brand}
        dock={dock}
        footer={footer}
        mode="fixed"
        navigation={navigation}
      >
        {children}
      </Frame>
    </>
  );
}
