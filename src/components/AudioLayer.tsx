import React from 'react';
import {Audio, interpolate, staticFile, useVideoConfig} from 'remotion';
import {settings} from '../data/settings';

/** Voiceover + optional music. Both are off until a file is set in src/data/settings.ts. */
export const AudioLayer: React.FC = () => {
  const {durationInFrames, fps} = useVideoConfig();
  return (
    <>
      {settings.voiceover ? <Audio src={staticFile(settings.voiceover)} /> : null}
      {settings.music ? (
        <Audio
          src={staticFile(settings.music)}
          volume={(f) =>
            settings.musicVolume *
            interpolate(f, [0, fps * 2, durationInFrames - fps * 3, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
          }
        />
      ) : null}
    </>
  );
};
