import "client-only";

import type { ReadonlyDeep } from "type-fest";

import type {
  PlaybackItem,
  PlaybackRecording,
} from "../../common/playback/types";

export type HistoryEntry = {
  path: string;
  query?: { [key: string]: string | string[] };
};

export type HistoryState = {
  entries: HistoryEntry[];
};

export type NowState = {
  counter: number;
  timer: number;
  timestamp: number;
};

export type PlaybackState = {
  connected: boolean;
  delay: number;
  item?: PlaybackItem;
  muted: boolean;
  playing: boolean;
  recording?: PlaybackRecording;
  volume: number;
};

export type State = {
  history: HistoryState;
  now?: NowState;
  playback: PlaybackState;
};

export type ReadonlyState = ReadonlyDeep<State>;

export type StateSubscribeCallback = (state: State) => void;

export type StateUnsubscribe = () => void;

export type StateSubscribe = (
  callback: StateSubscribeCallback,
) => StateUnsubscribe;
