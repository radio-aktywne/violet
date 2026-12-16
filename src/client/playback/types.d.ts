declare module "icecast-metadata-js" {
  import type { OggMetadata } from "icecast-metadata-player";

  type IcecastReadableStreamMetadata = {
    metadata: OggMetadata;
  };

  type IcecastReadableStreamOptions = {
    metadataTypes: "ogg"[];
    onMetadata: (value: IcecastReadableStreamMetadata) => void;
  };

  export class IcecastReadableStream {
    constructor(response: Response, options: IcecastReadableStreamOptions);
    startReading(): Promise<void>;
  }
}
