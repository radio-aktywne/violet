import { stringify } from "qs-esm";

import { createClient as createBeaverClient } from "./common/apis/beaver/client";
import { Sdk as BeaverSDK } from "./common/apis/beaver/sdk";
import { createClient as createICanHazDadJokeClient } from "./common/apis/icanhazdadjoke/client";
import { Sdk as ICanHazDadJokeSDK } from "./common/apis/icanhazdadjoke/sdk";
import { createClient as createPeonyClient } from "./common/apis/peony/client";
import { Sdk as PeonySDK } from "./common/apis/peony/sdk";
import { createUrl } from "./common/generic/lib/create-url";
import { loadConfig } from "./server/config/lib/load-config";
import { state } from "./server/state/vars/state";

export async function register() {
  const { config } = await loadConfig();

  const apis = {
    beaver: new BeaverSDK({
      client: createBeaverClient({
        baseUrl: createUrl({
          host: config.apis.beaver.host,
          path: config.apis.beaver.path,
          port: config.apis.beaver.port,
          scheme: config.apis.beaver.scheme,
        }).url,

        // Allow streamed request bodies
        // @ts-expect-error The DOM types don't have this option yet
        duplex: "half",
      }),
    }),

    icanhazdadjoke: new ICanHazDadJokeSDK({
      client: createICanHazDadJokeClient({
        baseUrl: createUrl({
          host: config.apis.icanhazdadjoke.host,
          path: config.apis.icanhazdadjoke.path,
          port: config.apis.icanhazdadjoke.port,
          scheme: config.apis.icanhazdadjoke.scheme,
        }).url,

        // Allow streamed request bodies
        // @ts-expect-error The DOM types don't have this option yet
        duplex: "half",
      }),
    }),

    peony: new PeonySDK({
      client: createPeonyClient({
        baseUrl: createUrl({
          host: config.apis.peony.host,
          path: config.apis.peony.path,
          port: config.apis.peony.port,
          scheme: config.apis.peony.scheme,
        }).url,

        // Allow streamed request bodies
        // @ts-expect-error The DOM types don't have this option yet
        duplex: "half",

        querySerializer: (query) => stringify(query),
      }),
    }),
  };

  state.current = {
    apis: apis,
    config: config,
  };
}
