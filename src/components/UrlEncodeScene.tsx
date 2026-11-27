import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {colors, fonts} from '../styles/theme';

const RAW = 'café & tea';

export const UrlEncodeScene: React.FC<{title: string; subtitle?: string}> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const chars = Array.from(RAW);
  const enc = chars.map((c) => encodeURIComponent(c));
  const full = `https://example.com/search?q=${encodeURIComponent(RAW)}`;
  const typed = full.slice(0, Math.floor(full.length * interpolate(frame, [durationInFrames * 0.55, durationInFrames * 0.92], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 280, display: 'flex', justifyContent: 'center', gap: 12}}>
        {chars.map((c, i) => {
          const unsafe = enc[i] !== c;
          const a = spring({frame: frame - 14 - i * 5, fps, config: {damping: 16}});
          const b = spring({frame: frame - Math.floor(durationInFrames * 0.25) - i * 7, fps, config: {damping: 16}});
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: a}}>
              <div style={{width: unsafe ? 120 : 70, height: 100, borderRadius: 16, background: unsafe ? 'rgba(244,114,182,0.2)' : colors.panel, border: `2px solid ${unsafe ? colors.magenta : colors.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.mono, fontSize: 56, color: colors.text}}>
                {c === ' ' ? '␣' : c}
              </div>
              <div style={{fontSize: 40, color: colors.dim, opacity: b}}>↓</div>
              <div style={{width: unsafe ? 120 : 70, height: 100, borderRadius: 16, background: unsafe ? 'rgba(34,211,238,0.15)' : 'transparent', border: `2px solid ${unsafe ? colors.cyan : 'transparent'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.mono, fontSize: unsafe ? 30 : 56, color: unsafe ? colors.cyan : colors.dim, opacity: b, transform: `scale(${interpolate(b, [0, 1], [0.7, 1])})`}}>
                {enc[i]}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 150, right: 150, bottom: 190, padding: '22px 34px', borderRadius: 20, background: colors.panel, border: `1px solid ${colors.border}`, fontFamily: fonts.mono, fontSize: 38, color: colors.str, whiteSpace: 'nowrap', overflow: 'hidden'}}>
        {typed || '\u00a0'}
      </div>
    </AbsoluteFill>
  );
};
