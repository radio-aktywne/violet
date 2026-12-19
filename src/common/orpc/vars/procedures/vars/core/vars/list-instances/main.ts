import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listInstances = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
