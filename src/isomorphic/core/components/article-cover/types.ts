import type { CoverInput } from "@radio-aktywne/ui";

import type { Image } from "../../../../common/apis/peony/types";

export type ArticleCoverInput = Omit<CoverInput, "children" | "ratio"> & {
  image?: Image | null;
};
