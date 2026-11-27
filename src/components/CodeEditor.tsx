import React from 'react';
import {useCurrentFrame} from 'remotion';
import {colors, fonts} from '../styles/theme';

const TOKEN = /(<!--.*?-->)|(<\/?[A-Za-z!][\w:-]*)|(\/?>)|("[^"]*"|'[^']*')|([A-Za-z:-]+)(?==)|(&[A-Za-z#0-9]+;)/g;

export const highlightLine = (line: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line)) !== null) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const color = m[1] ? colors.comment : m[2] || m[3] ? colors.tag : m[4] ? colors.str : m[5] ? colors.attr : colors.magenta;
    out.push(
      <span key={m.index} style={{color}}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
};

type Props = {
  code: string;
  /** 0..1 share of characters typed so far */
  progress: number;
  fileName?: string;
  fontSize?: number;
  /** 1-based line numbers to glow */
  highlightLines?: number[];
};

export const CodeEditor: React.FC<Props> = ({code, progress, fileName = 'index.html', fontSize = 34, highlightLines = []}) => {
  const frame = useCurrentFrame();
  const typed = code.slice(0, Math.floor(code.length * Math.min(1, Math.max(0, progress))));
  const lines = typed.split('\n');
  const cursorOn = Math.floor(frame / 15) % 2 === 0;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 28,
        background: colors.panel,
        border: `1px solid ${colors.border}`,
        boxShadow: `0 0 80px rgba(59,130,246,0.18), inset 0 0 40px rgba(139,92,246,0.06)`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: fonts.mono,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '18px 26px', borderBottom: `1px solid ${colors.border}`}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />
        ))}
        <div style={{marginLeft: 18, color: colors.dim, fontSize: 24}}>{fileName}</div>
      </div>
      <div style={{padding: '24px 30px', fontSize, lineHeight: 1.5, color: colors.text, whiteSpace: 'pre', flex: 1}}>
        {lines.map((line, i) => {
          const glow = highlightLines.includes(i + 1);
          const isLast = i === lines.length - 1;
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                background: glow ? 'rgba(34,211,238,0.12)' : 'transparent',
                borderLeft: `4px solid ${glow ? colors.cyan : 'transparent'}`,
                marginLeft: -30,
                paddingLeft: 26,
              }}
            >
              <span style={{width: 56, color: colors.comment, textAlign: 'right', marginRight: 24, userSelect: 'none'}}>{i + 1}</span>
              <span>
                {highlightLine(line)}
                {isLast && progress < 1 && cursorOn ? <span style={{color: colors.cyan}}>▍</span> : null}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
