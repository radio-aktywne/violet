import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listHosts = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
