import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const getContact = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
