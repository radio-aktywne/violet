import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const getShowBySlug = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
