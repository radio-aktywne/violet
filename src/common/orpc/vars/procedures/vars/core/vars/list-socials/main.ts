import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listSocials = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
