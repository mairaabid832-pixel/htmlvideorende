import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {BrowserPreview} from './BrowserPreview';
import {colors, fonts} from '../styles/theme';

export type Part = {text: string; label: string; color: string};
type Props = {title: string; subtitle?: string; parts: Part[]; groupLabel?: string; previewHtml: string; fontSize?: number};

/** Splits one line of code into labelled parts that light up one by one, then shows its browser output. */
export const AnatomyScene: React.FC<Props> = ({title, subtitle, parts, groupLabel, previewHtml, fontSize = 72}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const step = Math.floor((durationInFrames * 0.5) / parts.length);
  const previewIn = spring({frame: frame - Math.floor(durationInFrames * 0.6), fps, config: {damping: 200}});
  const groupIn = spring({frame: frame - 20 - parts.length * step, fps, config: {damping: 200}});

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'flex-start'}}>
          {parts.map((p, i) => {
            const a = spring({frame: frame - 20 - i * step, fps, config: {damping: 16}});
            return (
              <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: p.label.length * 17, opacity: a, transform: `translateY(${interpolate(a, [0, 1], [30, 0])}px)`}}>
                <div style={{fontFamily: fonts.mono, fontSize, color: p.color, whiteSpace: 'pre', textShadow: `0 0 28px ${p.color}55`}}>{p.text}</div>
                <div style={{height: 5, width: '100%', background: p.color, borderRadius: 3, marginTop: 6, opacity: p.label ? 1 : 0}} />
                <div style={{fontFamily: fonts.sans, fontSize: 30, color: colors.dim, marginTop: 10, whiteSpace: 'nowrap'}}>{p.label}</div>
              </div>
            );
          })}
        </div>
        {groupLabel ? (
          <div style={{marginTop: 16, opacity: groupIn, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%'}}>
            <div style={{height: 6, width: interpolate(groupIn, [0, 1], [0, 1300]), background: `linear-gradient(90deg, ${colors.cyan}, ${colors.violet})`, borderRadius: 3}} />
            <div style={{fontFamily: fonts.sans, fontSize: 36, fontWeight: 700, color: colors.text, marginTop: 10}}>{groupLabel}</div>
          </div>
        ) : null}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 460,
          width: 1000,
          bottom: 170,
          height: 250,
          opacity: previewIn,
          transform: `translateY(${interpolate(previewIn, [0, 1], [60, 0])}px)`,
        }}
      >
        <BrowserPreview html={previewHtml} />
      </div>
    </AbsoluteFill>
  );
};
