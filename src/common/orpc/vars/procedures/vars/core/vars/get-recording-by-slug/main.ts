import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const getRecordingBySlug = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
