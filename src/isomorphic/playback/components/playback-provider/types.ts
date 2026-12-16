import type { PropsWithChildren } from "react";

type Url = {
  host: string;
  mount: string;
  path?: null | string;
  port?: null | number;
  scheme: string;
};

type Urls = {
  quokka: Url;
};

export type PlaybackProviderInput = PropsWithChildren<{
  urls: Urls;
}>;
