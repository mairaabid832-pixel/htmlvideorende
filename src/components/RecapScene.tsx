import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {data} from '../config';
import {colors, fonts} from '../styles/theme';

const PARTS: Record<string, string> = {A: 'Fundamentals', B: 'Content and Structure', C: 'Interactive HTML', D: 'Advanced HTML'};

export const RecapScene: React.FC<{title: string; subtitle?: string}> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const total = data.syllabus.length;
  const count = Math.round(interpolate(frame, [10, durationInFrames * 0.55], [0, total], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 250, display: 'flex', gap: 28}}>
        {Object.keys(PARTS).map((k, i) => {
          const n = data.syllabus.filter((t) => t.part === k).length;
          const p = spring({frame: frame - 16 - i * 14, fps, config: {damping: 14}});
          return (
            <div key={k} style={{flex: 1, borderRadius: 26, padding: 30, background: colors.panel, border: `1px solid ${colors.border}`, opacity: p, transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px)`}}>
              <div style={{fontFamily: fonts.mono, fontSize: 30, color: colors.cyan}}>PART {k}</div>
              <div style={{fontFamily: fonts.sans, fontSize: 40, fontWeight: 800, color: colors.text, margin: '10px 0'}}>{PARTS[k]}</div>
              <div style={{fontFamily: fonts.mono, fontSize: 56, color: colors.violet}}>{n}</div>
              <div style={{fontFamily: fonts.sans, fontSize: 26, color: colors.dim}}>topics</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 190, textAlign: 'center', fontFamily: fonts.sans}}>
        <span style={{fontSize: 150, fontWeight: 900, background: `linear-gradient(90deg, ${colors.cyan}, ${colors.violet}, ${colors.magenta})`, WebkitBackgroundClip: 'text', color: 'transparent'}}>{count}</span>
        <span style={{fontSize: 56, color: colors.text, marginLeft: 22}}>topics covered</span>
      </div>
    </AbsoluteFill>
  );
};
