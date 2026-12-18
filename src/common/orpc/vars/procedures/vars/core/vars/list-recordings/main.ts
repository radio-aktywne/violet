import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listRecordings = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
