import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {colors, fonts} from '../styles/theme';

const editors = ['VS Code', 'Sublime Text', 'Notepad', 'TextEdit'];
const steps = [
  {n: '1', t: 'Write', c: '<h1>Hello</h1>'},
  {n: '2', t: 'Save as', c: 'index.html'},
  {n: '3', t: 'Open in a browser', c: 'double-click'},
];

export const EditorsScene: React.FC<{title: string; subtitle?: string}> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const stepGap = Math.floor((durationInFrames * 0.5) / 3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 250, display: 'flex', gap: 28}}>
        {editors.map((e, i) => {
          const p = spring({frame: frame - 12 - i * 8, fps, config: {damping: 15}});
          return (
            <div key={e} style={{flex: 1, height: 190, borderRadius: 24, background: colors.panel, border: `1px solid ${colors.border}`, opacity: p, transform: `translateY(${interpolate(p, [0, 1], [50, 0])}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
              <div style={{display: 'flex', gap: 8}}>
                {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                  <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />
                ))}
              </div>
              <div style={{fontFamily: fonts.sans, fontSize: 38, fontWeight: 700, color: colors.text}}>{e}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 560, display: 'flex', alignItems: 'center', gap: 20}}>
        {steps.map((s, i) => {
          const p = spring({frame: frame - Math.floor(durationInFrames * 0.3) - i * stepGap, fps, config: {damping: 14}});
          return (
            <React.Fragment key={s.n}>
              <div style={{flex: 1, borderRadius: 24, padding: '26px 30px', background: 'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.25))', border: `1px solid ${colors.border}`, opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`}}>
                <div style={{fontFamily: fonts.mono, color: colors.cyan, fontSize: 30}}>STEP {s.n}</div>
                <div style={{fontFamily: fonts.sans, fontSize: 44, fontWeight: 800, color: colors.text, marginTop: 4}}>{s.t}</div>
                <div style={{fontFamily: fonts.mono, fontSize: 32, color: colors.str, marginTop: 8}}>{s.c}</div>
              </div>
              {i < steps.length - 1 ? <div style={{fontSize: 56, color: colors.violet, opacity: p}}>→</div> : null}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
