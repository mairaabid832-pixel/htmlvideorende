import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {colors, fonts} from '../styles/theme';

type Props = {
  title: string;
  subtitle?: string;
  leftTitle: string;
  rightTitle: string;
  rows: {left: string; right: string}[];
  /** show a cross on the left and a tick on the right */
  verdict?: boolean;
  fontSize?: number;
};

/** Two columns that reveal rule by rule: HTML vs XHTML, avoid vs prefer, class vs id. */
export const CompareScene: React.FC<Props> = ({title, subtitle, leftTitle, rightTitle, rows, verdict = false, fontSize = 34}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const gap = Math.floor((durationInFrames * 0.6) / rows.length);
  const head = spring({frame: frame - 6, fps, config: {damping: 200}});
  const col = (side: 'l' | 'r') => ({
    flex: 1,
    padding: '16px 26px',
    borderRadius: 18,
    background: colors.panel,
    border: `1px solid ${side === 'l' ? 'rgba(34,211,238,0.45)' : 'rgba(139,92,246,0.55)'}`,
    fontFamily: fonts.mono,
    fontSize,
    color: colors.text,
    whiteSpace: 'pre-wrap' as const,
    display: 'flex',
    alignItems: 'center',
    gap: 18,
  });
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 250}}>
        <div style={{display: 'flex', gap: 30, marginBottom: 22, opacity: head}}>
          <div style={{flex: 1, fontFamily: fonts.sans, fontSize: 42, fontWeight: 800, color: colors.cyan}}>{leftTitle}</div>
          <div style={{flex: 1, fontFamily: fonts.sans, fontSize: 42, fontWeight: 800, color: colors.violet}}>{rightTitle}</div>
        </div>
        {rows.map((r, i) => {
          const p = spring({frame: frame - 30 - i * gap, fps, config: {damping: 18}});
          return (
            <div key={i} style={{display: 'flex', gap: 30, marginBottom: 22, opacity: p, transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px)`}}>
              <div style={col('l')}>
                {verdict ? <span style={{color: '#f87171', fontSize: 44}}>✗</span> : null}
                <span>{r.left}</span>
              </div>
              <div style={col('r')}>
                {verdict ? <span style={{color: '#4ade80', fontSize: 44}}>✓</span> : null}
                <span>{r.right}</span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
