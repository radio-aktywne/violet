import { orpcContractRootBase } from "../../../../../../../bases/root";
import { Schemas } from "./schemas";

export const getArticleBySlug = orpcContractRootBase
  .input(Schemas.Input)
  .output(Schemas.Output);
