import "server-only";

import type { Sdk as BeaverSDK } from "../../common/apis/beaver/sdk";
import type { Sdk as ICanHazDadJokeSDK } from "../../common/apis/icanhazdadjoke/sdk";
import type { Sdk as PeonySDK } from "../../common/apis/peony/sdk";
import type { Config } from "../config/types";

export type APIs = {
  beaver: BeaverSDK;
  icanhazdadjoke: ICanHazDadJokeSDK;
  peony: PeonySDK;
};

export type State = {
  apis: APIs;
  config: Config;
};
