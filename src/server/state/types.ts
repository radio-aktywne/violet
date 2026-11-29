import "server-only";

import type { Sdk as ICanHazDadJokeSDK } from "../../common/apis/icanhazdadjoke/sdk";
import type { Sdk as PeonySDK } from "../../common/apis/peony/sdk";
import type { Config } from "../config/types";

export type APIs = {
  icanhazdadjoke: ICanHazDadJokeSDK;
  peony: PeonySDK;
};

export type State = {
  apis: APIs;
  config: Config;
};
