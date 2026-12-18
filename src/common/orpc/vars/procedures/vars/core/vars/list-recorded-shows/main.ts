import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listRecordedShows = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
