const svg = (s: string) => 'data:image/svg+xml,' + encodeURIComponent(s);
const page = (s: string) => 'data:text/html,' + encodeURIComponent(s);

/** Virtual project folder: the preview resolves src/href values like a real browser would resolve file paths. */
export const siteFiles: Record<string, string> = {
  'mountain.svg': svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="400" height="240" fill="url(#g)"/><path d="M0 240 L120 90 L200 170 L280 60 L400 240Z" fill="#0b1226"/><circle cx="320" cy="50" r="20" fill="#fde68a"/></svg>',
  ),
  'favicon.svg': svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#8b5cf6"/><path d="M8 8l4 16 4-10 4 10 4-16" stroke="#fff" stroke-width="3" fill="none"/></svg>',
  ),
  'page.html': page(
    '<body style="margin:0;padding:14px;font-family:sans-serif;background:#ede9fe"><h3 style="margin:0">I live inside an iframe</h3><p>A page inside a page.</p></body>',
  ),
};
