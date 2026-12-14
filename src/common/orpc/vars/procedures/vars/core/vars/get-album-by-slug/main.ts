import { orpcContractRootBase } from "../../../../../bases/root";
import { Schemas } from "./schemas";

export const getAlbumBySlug = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
