import React from 'react';
import {spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {colors, fonts} from '../styles/theme';

export const SectionTitle: React.FC<{title: string; subtitle?: string; size?: number}> = ({title, subtitle, size = 76}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame, fps, config: {damping: 200}});
  const b = spring({frame: frame - 8, fps, config: {damping: 200}});
  return (
    <div style={{fontFamily: fonts.sans}}>
      <div style={{overflow: 'hidden', height: size * 1.2}}>
        <div
          style={{
            fontSize: size,
            fontWeight: 800,
            lineHeight: 1.2,
            transform: `translateY(${interpolate(a, [0, 1], [size * 1.2, 0])}px)`,
            background: `linear-gradient(90deg, ${colors.text}, ${colors.cyan} 60%, ${colors.violet})`,
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {title}
        </div>
      </div>
      {subtitle ? (
        <div style={{fontSize: 30, color: colors.dim, marginTop: 6, opacity: b, transform: `translateY(${interpolate(b, [0, 1], [20, 0])}px)`}}>
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};
