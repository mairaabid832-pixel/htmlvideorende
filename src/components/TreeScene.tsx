import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {TreeDiagram, type TreeNode} from './TreeDiagram';
import {colors, fonts} from '../styles/theme';

type Props = {title: string; subtitle?: string; root: TreeNode; notes?: string[]; width?: number};

export const TreeScene: React.FC<Props> = ({title, subtitle, root, notes = [], width = 1500}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const noteStart = Math.floor(durationInFrames * 0.45);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: (1920 - width) / 2, top: 290}}>
        <TreeDiagram root={root} width={width} levelGap={notes.length ? 120 : 150} stagger={Math.max(6, Math.floor((durationInFrames * 0.3) / 10))} />
      </div>
      {notes.length ? (
        <div style={{position: 'absolute', left: 90, right: 90, bottom: 170, display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'center'}}>
          {notes.map((n, i) => {
            const p = spring({frame: frame - noteStart - i * 14, fps, config: {damping: 16}});
            return (
              <div
                key={n}
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 30,
                  color: colors.str,
                  padding: '12px 24px',
                  borderRadius: 16,
                  background: colors.panel,
                  border: `1px solid ${colors.border}`,
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`,
                }}
              >
                {n}
              </div>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
