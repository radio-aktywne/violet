import type { PropsWithChildren, ReactNode } from "react";

export type PageLayoutInput = PropsWithChildren<{
  brand?: ReactNode;
  dock?: ReactNode;
  footer?: ReactNode;
  navigation?: ReactNode;
}>;
