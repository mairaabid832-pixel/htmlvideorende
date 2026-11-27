import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {data} from '../config';
import {colors, fonts} from '../styles/theme';

const LIMIT = 11; // words per caption, same as scripts/voiceover_kit.py --max-words

const chunk = (text: string): string[] => {
  const parts: string[] = [];
  let cur: string[] = [];
  for (const t of text.split(/\s+/)) {
    cur.push(t);
    if (cur.length >= LIMIT || (/[.,;:?!]$/.test(t) && cur.length >= Math.max(4, Math.floor(LIMIT / 2)))) {
      parts.push(cur.join(' '));
      cur = [];
    }
  }
  if (cur.length) {
    if (parts.length && cur.length < 3) parts[parts.length - 1] += ' ' + cur.join(' ');
    else parts.push(cur.join(' '));
  }
  return parts;
};

type Cue = {start: number; end: number; text: string};
const cues: Cue[] = data.narration.flatMap((n) => {
  const parts = chunk(n.text);
  const weights = parts.map((p) => Math.max(1, p.length));
  const total = weights.reduce((a, b) => a + b, 0);
  let t = n.start;
  return parts.map((p, i) => {
    const d = ((n.end - n.start) * weights[i]) / total;
    const cue = {start: t, end: t + d, text: p};
    t += d;
    return cue;
  });
});

/** Short caption cues (never more than two lines) that follow the narration timeline. */
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          maxWidth: 1500,
          padding: '12px 34px',
          borderRadius: 20,
          background: 'rgba(5,7,15,0.85)',
          border: `1px solid ${colors.border}`,
          color: colors.text,
          fontFamily: fonts.sans,
          fontSize: 36,
          lineHeight: 1.3,
          textAlign: 'center',
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};
