import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listShows = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
