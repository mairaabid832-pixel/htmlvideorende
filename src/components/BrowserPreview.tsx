import React from 'react';
import {colors, fonts} from '../styles/theme';
import {siteFiles} from '../data/assets';

type Props = {
  /** Real HTML string. The preview renders exactly what the editor shows. */
  html: string;
  url?: string;
  /** Extra CSS applied inside the page; use for annotation (outlines) or the lesson's CSS context */
  pageCss?: string;
  pageWidth?: number | string;
  files?: Record<string, string>;
};

const BASE_CSS = `
  .page{font-family:Georgia,'Times New Roman',serif;color:#111;background:#fff;padding:28px 36px;min-height:100%;font-size:30px;line-height:1.4;box-sizing:border-box}
  .page head,.page title,.page meta,.page link,.page script{display:none}
  .page table{border-collapse:collapse}
  .page td,.page th{padding:6px 14px}
  .page button{font-size:26px;padding:8px 20px;border-radius:8px}
  .page input{font-size:22px;padding:6px 10px}
  .page a{color:#2563eb}
`;

const closeStyle = (h: string) => (h.lastIndexOf('<style') > h.lastIndexOf('</style>') ? h + '</style>' : h);

/** Prefix every selector with .page so lesson CSS can never restyle the video UI. */
const scope = (css: string) =>
  css.replace(/([^{}]+)\{([^{}]*)\}/g, (m: string, sel: string, body: string) => {
    const s = sel.trim();
    if (s.startsWith('@')) return m;
    const scoped = s
      .split(',')
      .map((x) => {
        const t = x.trim();
        return t === 'body' || t === 'html' ? '.page' : `.page ${t}`;
      })
      .join(',');
    return `${scoped}{${body}}`;
  });

export const prepareHtml = (html: string, files: Record<string, string>) =>
  closeStyle(html)
    .replace(/<style>([\s\S]*?)<\/style>/g, (_m: string, c: string) => `<style>${scope(c)}</style>`)
    .replace(/(src|href)="([^"]+)"/g, (m: string, a: string, p: string) => (files[p] ? `${a}="${files[p]}"` : m));

export const BrowserPreview: React.FC<Props> = ({html, url = 'localhost/index.html', pageCss = '', pageWidth = '100%', files = siteFiles}) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 28,
        overflow: 'hidden',
        background: '#fff',
        border: `1px solid ${colors.border}`,
        boxShadow: `0 0 80px rgba(34,211,238,0.2)`,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', background: '#e8ecf4'}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />
        ))}
        <div style={{flex: 1, marginLeft: 14, background: '#fff', borderRadius: 16, padding: '6px 18px', fontFamily: fonts.sans, fontSize: 20, color: '#556'}}>
          {url}
        </div>
      </div>
      <div style={{flex: 1, overflow: 'hidden', position: 'relative'}}>
        <style>{BASE_CSS + pageCss}</style>
        <div className="page" style={{width: pageWidth}} dangerouslySetInnerHTML={{__html: prepareHtml(html, files)}} />
      </div>
    </div>
  );
};
