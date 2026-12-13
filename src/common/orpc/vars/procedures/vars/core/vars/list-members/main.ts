import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listMembers = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
