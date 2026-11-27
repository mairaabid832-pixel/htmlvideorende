import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {data} from '../config';
import {colors} from '../styles/theme';

/** Thin timeline along the top with a tick per scene. */
export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 8, background: 'rgba(255,255,255,0.06)'}}>
      <div style={{width: `${(frame / durationInFrames) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${colors.cyan}, ${colors.violet})`}} />
      {data.scenes.slice(1).map((s) => (
        <div key={s.id} style={{position: 'absolute', top: 0, bottom: 0, left: `${((s.start * fps) / durationInFrames) * 100}%`, width: 2, background: colors.bg0}} />
      ))}
    </div>
  );
};
