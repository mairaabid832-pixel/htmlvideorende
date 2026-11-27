import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {CodeEditor} from './CodeEditor';
import {siteFiles} from '../data/assets';
import {colors, fonts} from '../styles/theme';

type Props = {title: string; subtitle?: string; code: string; tabTitle: string};

/** Favicon and page title: both appear on the browser tab the moment their line of code is complete. */
export const TabScene: React.FC<Props> = ({title, subtitle, code, tabTitle}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const progress = interpolate(frame, [0.08 * durationInFrames, 0.62 * durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const typed = code.slice(0, Math.floor(code.length * progress));
  const hasTitle = typed.includes('</title>');
  const hasIcon = /href="favicon\.svg">/.test(typed);
  const tIn = spring({frame: hasTitle ? frame - Math.floor(durationInFrames * 0.3) : -100, fps, config: {damping: 14}});
  const iIn = spring({frame: hasIcon ? frame - Math.floor(durationInFrames * 0.55) : -100, fps, config: {damping: 12}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 90, top: 250, width: 800, height: 420}}>
        <CodeEditor code={code} progress={progress} fontSize={28} fileName="index.html" highlightLines={progress >= 1 ? [2, 3] : []} />
      </div>
      <div style={{position: 'absolute', left: 980, top: 250, width: 850}}>
        <div style={{background: '#dfe5f1', borderRadius: '22px 22px 0 0', padding: '16px 18px 0'}}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: '16px 16px 0 0', padding: '14px 22px', minWidth: 360, height: 70}}>
            <div style={{width: 36, height: 36, flex: 'none'}}>
              <img src={siteFiles['favicon.svg']} width={36} height={36} style={{opacity: iIn, transform: `scale(${iIn})`}} />
            </div>
            <div style={{fontFamily: fonts.sans, fontSize: 30, color: '#1f2937', opacity: tIn, transform: `translateX(${interpolate(tIn, [0, 1], [-20, 0])}px)`}}>
              {tabTitle}
            </div>
          </div>
        </div>
        <div style={{background: '#fff', height: 260, borderRadius: '0 0 22px 22px', border: `1px solid ${colors.border}`, fontFamily: fonts.sans, color: '#475569', fontSize: 28, padding: 30}}>
          Page content goes here
        </div>
        <div style={{display: 'flex', gap: 26, marginTop: 24, fontFamily: fonts.sans, fontSize: 30, color: colors.dim}}>
          <span style={{opacity: iIn}}>
            <span style={{color: colors.violet}}>●</span> favicon
          </span>
          <span style={{opacity: tIn}}>
            <span style={{color: colors.cyan}}>●</span> page title
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
