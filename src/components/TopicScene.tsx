import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {colors, fonts} from '../styles/theme';

type Props = {title: string; topics: {id: number; title: string}[]; partLabel?: string};

/** Fallback scene: animated title + one chip per syllabus topic, so every topic is on screen. */
export const TopicScene: React.FC<Props> = ({title, topics, partLabel}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const usable = Math.max(1, durationInFrames - 60);
  const gap = Math.min(18, Math.floor(usable / Math.max(1, topics.length)));

  return (
    <AbsoluteFill>
      {Array.from({length: 36}).map((_, i) => {
        const x = random(`px${i}`) * 1920;
        const y0 = random(`py${i}`) * 1080;
        const speed = 0.2 + random(`ps${i}`) * 0.6;
        const y = (y0 - frame * speed + 1080) % 1080;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 6,
              height: 6,
              borderRadius: 3,
              background: i % 2 ? colors.cyan : colors.violet,
              opacity: 0.35,
            }}
          />
        );
      })}
      <div style={{position: 'absolute', left: 120, top: 150}}>
        {partLabel ? <div style={{fontFamily: fonts.mono, color: colors.cyan, fontSize: 28, marginBottom: 12}}>{partLabel}</div> : null}
        <SectionTitle title={title} size={96} />
      </div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 460, display: 'flex', flexWrap: 'wrap', gap: 20}}>
        {topics.map((t, i) => {
          const p = spring({frame: frame - 30 - i * gap, fps, config: {damping: 14, stiffness: 120}});
          return (
            <div
              key={t.id}
              style={{
                fontFamily: fonts.mono,
                fontSize: 34,
                color: colors.text,
                padding: '14px 26px',
                borderRadius: 18,
                background: colors.panel,
                border: `1px solid ${colors.border}`,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [40, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
              }}
            >
              <span style={{color: colors.violet}}>{String(t.id).padStart(2, '0')}</span> {t.title}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
