import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const listAlbums = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
