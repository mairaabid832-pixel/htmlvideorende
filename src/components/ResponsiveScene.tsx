import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {CodeEditor} from './CodeEditor';
import {BrowserPreview} from './BrowserPreview';
import {colors, fonts} from '../styles/theme';

type Props = {
  title: string;
  subtitle?: string;
  /** code shown in the editor (includes the @media rule) */
  code: string;
  previewHtml: string;
  /** rules that always apply (match the code) */
  baseCss: string;
  /** contents of the @media (max-width: 700px) block, applied by the scene when the window is that narrow */
  mobileCss: string;
  breakpoint?: number;
  fontSize?: number;
};

/** Desktop -> tablet -> phone. The mobile rules switch on exactly where the code's media query says they do. */
export const ResponsiveScene: React.FC<Props> = ({title, subtitle, code, previewHtml, baseCss, mobileCss, breakpoint = 700, fontSize = 26}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const f = frame / durationInFrames;
  const progress = interpolate(f, [0.05, 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const ease = Easing.inOut(Easing.cubic);
  const w = interpolate(f, [0.36, 0.48, 0.6, 0.72], [930, 620, 620, 330], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const label = w >= 900 ? 'Desktop' : w >= 500 ? 'Tablet' : 'Phone';
  const css = baseCss + (w <= breakpoint ? mobileCss : '');
  const enter = spring({frame, fps, config: {damping: 200}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 90, top: 230, width: 760, bottom: 175, opacity: enter}}>
        <CodeEditor code={code} progress={progress} fontSize={fontSize} fileName="index.html" highlightLines={f > 0.6 ? [] : []} />
      </div>
      <div style={{position: 'absolute', left: 880, right: 90, top: 230, bottom: 175, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{fontFamily: fonts.mono, fontSize: 30, color: colors.cyan, marginBottom: 14}}>
          {label} · {Math.round(w)}px
        </div>
        <div style={{width: w, flex: 1}}>
          <BrowserPreview html={previewHtml} pageCss={css} url="localhost" />
        </div>
      </div>
    </AbsoluteFill>
  );
};
