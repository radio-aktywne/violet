import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listAuthors = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
