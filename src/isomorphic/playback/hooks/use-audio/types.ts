export type UseAudioProgress = {
  duration: number;
  position: number;
  rate: number;
};

export type UseAudioAudio = {
  progress?: UseAudioProgress;
  seek: (time: number) => void;
};

export type UseAudioInput = object;

export type UseAudioOutput = {
  audio: UseAudioAudio;
};
