export type UseStreamStream = {
  clear: () => void;
  receive: (metadata: unknown) => void;
};

export type UseStreamInput = object;

export type UseStreamOutput = {
  stream: UseStreamStream;
};
