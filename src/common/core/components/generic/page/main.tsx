import { Box } from "@mantine/core";

import type { PageInput } from "./types";

import classes from "./styles.module.css";

export function Page({ children }: PageInput) {
  return <Box className={classes.box}>{children}</Box>;
}
