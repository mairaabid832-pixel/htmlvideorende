import type {Demo} from '../components/LiveCodeScene';

// Scene id -> live code demo. The same string is typed in the editor AND rendered in the browser.
// Rules: valid modern HTML, <= 13 lines, no external URLs, CSS scoped by the preview.
// pageCss only annotates the preview (outlines, spacing); it is never part of the lesson.

const cursorSvg =
  '<svg style="position:absolute;left:58%;top:62%;width:38px;height:38px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.45))" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2 4 8-3 1-4-8-5 5z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg>';
const withCursor = (inner: string) => `<span style="position:relative;display:inline-block">${inner}${cursorSvg}</span>`;
const backdrop = '<div style="position:absolute;inset:0;background:rgba(5,7,15,.5)"></div>';
const DIALOG_CSS =
  '.page dialog[open]{position:absolute;top:46%;left:50%;transform:translateX(-50%);border:none;border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.45);padding:18px 30px;z-index:5}';
const OUTLINE = (sel: string) => `${sel}{outline:2px dashed #7c3aed;outline-offset:-2px;background:#f5f3ff;padding:8px 12px;margin:6px 0}`;

export const demos: Record<string, Demo> = {
  intro: {
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Welcome to HTML.</p>
</body>
</html>`,
    highlightLines: [7, 8],
  },

  headings: {
    fileName: 'headings.html',
    code: `<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>`,
    highlightLines: [1],
  },

  paragraphs: {
    fileName: 'paragraphs.html',
    code: `<p>This is one paragraph,
   even across two lines.</p>
<p>This is another.<br>
   A new line starts here.</p>`,
    fontSize: 30,
    highlightLines: [3],
  },

  styles: {
    fileName: 'styles.html',
    code: `<h1 style="color: #6d28d9;">
  Styled heading
</h1>
<p style="font-size: 28px;">
  Bigger text
</p>`,
    fontSize: 30,
    highlightLines: [1, 4],
  },

  project1: {
    fileName: 'about.html',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>About Me</title>
</head>
<body>
  <h1>Hi, I am Alex</h1>
  <p>I am learning HTML.</p>
  <a href="https://example.com">
    My favorite site
  </a>
</body>
</html>`,
    fontSize: 28,
  },

  formatting: {
    fileName: 'format.html',
    code: `<p><strong>Important</strong> text</p>
<p><em>Emphasized</em> text</p>
<p><mark>Highlighted</mark> text</p>
<p>H<sub>2</sub>O and x<sup>2</sup></p>
<p><del>Old</del> <ins>New</ins></p>`,
    fontSize: 26,
  },

  quotations: {
    fileName: 'quotes.html',
    code: `<blockquote>
  Small steps build big pages.
</blockquote>
<p>She said <q>start small</q>.</p>
<p><cite>The HTML Book</cite></p>`,
    fontSize: 28,
    highlightLines: [1, 4],
  },

  comments: {
    fileName: 'comments.html',
    code: `<!-- This is a comment -->
<h1>Visible heading</h1>
<!-- <p>Hidden paragraph</p> -->
<p>Visible paragraph</p>`,
    fontSize: 28,
    highlightLines: [1, 3],
  },

  colors: {
    fileName: 'colors.html',
    code: `<h2 style="color: tomato;">Name</h2>
<h2 style="color: #3b82f6;">Hex</h2>
<h2 style="color: rgb(139, 92, 246);">
  RGB
</h2>
<p style="background-color: #fde68a;">
  Background color
</p>`,
    fontSize: 28,
  },

  css: {
    fileName: 'css.html',
    code: `<style>
  h1 { color: #6d28d9; }
  p {
    font-size: 26px;
    color: #475569;
  }
</style>
<h1>Styled by CSS</h1>
<p>One rule, every paragraph.</p>
<p>Both look the same.</p>`,
    fontSize: 28,
    highlightLines: [2, 3],
  },

  project2: {
    fileName: 'intro.html',
    code: `<style>
  body { font-family: sans-serif; }
  h1 { color: #6d28d9; }
  blockquote { color: #475569; }
</style>
<h1>About <em>Alex</em></h1>
<p>I am <strong>learning</strong> HTML.</p>
<blockquote>
  Small steps build big pages.
</blockquote>
<p style="background-color: #fde68a;">
  Next stop: links and images!
</p>`,
    fontSize: 24,
  },

  links: {
    fileName: 'links.html',
    code: `<p><a href="https://example.com">
  Visit Example</a></p>
<p><a href="#top">Jump to the top</a></p>
<p><a href="https://example.com"
  target="_blank">Open in new tab</a></p>`,
    fontSize: 26,
    highlightLines: [1],
  },

  images: {
    fileName: 'images.html',
    code: `<img src="mountain.svg"
     alt="Purple mountains at dusk"
     width="320">`,
    fontSize: 30,
    highlightLines: [1, 2],
  },

  tables: {
    fileName: 'table.html',
    code: `<table>
  <tr>
    <th>Day</th><th>Topic</th>
  </tr>
  <tr>
    <td>Mon</td><td>HTML</td>
  </tr>
  <tr>
    <td>Tue</td><td>CSS</td>
  </tr>
</table>`,
    fontSize: 28,
    pageCss: '.page th,.page td{border:1px solid #889}',
  },

  lists: {
    fileName: 'lists.html',
    code: `<ul>
  <li>Read the lesson</li>
  <li>Write some code</li>
</ul>
<ol>
  <li>Plan</li>
  <li>Build</li>
</ol>`,
    fontSize: 30,
  },

  project3: {
    fileName: 'info.html',
    code: `<h2>Mount Info</h2>
<img src="mountain.svg"
     alt="Mountains" width="240">
<ul>
  <li>Height: 4,200 m</li>
  <li><a href="#top">More facts</a></li>
</ul>
<table>
  <tr><th>Month</th><th>Snow</th></tr>
  <tr><td>Jan</td><td>Heavy</td></tr>
</table>`,
    fontSize: 26,
    pageCss: '.page th,.page td{border:1px solid #889}.page{font-size:22px}',
  },

  blockdiv: {
    fileName: 'block-inline.html',
    code: `<div>Block one</div>
<div>Block two</div>
<span>Inline one</span>
<span>Inline two</span>
<p>Text <span>inline</span> text</p>`,
    fontSize: 28,
    pageCss: '.page div{background:#bfdbfe;margin:4px 0}.page span{background:#fde68a}',
  },

  classid: {
    fileName: 'class-id.html',
    code: `<style>
  .card {
    background: #e0e7ff;
    padding: 8px;
  }
  #main-title { color: #6d28d9; }
</style>
<h1 id="main-title">Cards</h1>
<div class="card">One</div>
<div class="card">Two</div>`,
    fontSize: 28,
    highlightLines: [2, 6],
    pageCss: '.page .card{margin:6px 0}',
  },

  project4: {
    fileName: 'structure.html',
    code: `<style>
  .box {
    background: #e0e7ff;
    padding: 10px;
    margin: 8px 0;
  }
  #top { color: #6d28d9; }
</style>
<div id="top"><h2>My Page</h2></div>
<div class="box">About me</div>
<div class="box">My projects</div>
<div class="box">Contact</div>`,
    fontSize: 26,
  },

  buttons: {
    fileName: 'button.html',
    code: `<button onclick="this.textContent='Thanks!'">
  Click me
</button>`,
    fontSize: 23,
    highlightLines: [1],
    pageCss: '.page{font-size:36px}.page button{font-size:34px;padding:12px 28px}',
    states: [
      {at: 0.66, html: `<h2>Try it</h2><p>${'<button>Click me</button>'}</p>`},
      {at: 0.76, html: `<h2>Try it</h2><p>${withCursor('<button>Click me</button>')}</p>`},
      {at: 0.84, html: `<h2>Try it</h2><p>${withCursor('<button>Thanks!</button>')}</p>`},
    ],
  },

  iframes: {
    fileName: 'iframe.html',
    code: `<iframe
  src="page.html"
  title="Embedded page"
  width="400" height="160">
</iframe>`,
    fontSize: 30,
    highlightLines: [2, 3],
    pageCss: '.page iframe{border:2px solid #8b5cf6;border-radius:10px}',
  },

  javascript: {
    fileName: 'script.html',
    code: `<button id="btn">Say hello</button>
<p id="msg">Nothing yet</p>
<script>
  btn.onclick = () => {
    msg.textContent = 'Hello!';
  };
</script>`,
    fontSize: 28,
    highlightLines: [4, 5],
    pageCss: '.page{font-size:34px}.page button{font-size:32px;padding:10px 26px}',
    states: [
      {at: 0.66, html: `<p><button>Say hello</button></p><p>Nothing yet</p>`},
      {at: 0.76, html: `<p>${withCursor('<button>Say hello</button>')}</p><p>Nothing yet</p>`},
      {at: 0.84, html: `<p>${withCursor('<button>Say hello</button>')}</p><p style="color:#7c3aed;font-weight:700">Hello!</p>`},
    ],
  },

  layout: {
    fileName: 'layout.html',
    code: `<style>
  .row { display: flex; gap: 10px; }
</style>
<header>Header</header>
<div class="row">
  <nav>Menu</nav>
  <main>Content</main>
</div>
<footer>Footer</footer>`,
    fontSize: 28,
    highlightLines: [2],
    pageCss:
      '.page header,.page nav,.page main,.page footer{background:#ddd6fe;padding:12px;margin:6px 0;border-radius:8px}.page nav{width:120px}.page main{flex:1;min-height:130px}',
  },

  code: {
    fileName: 'code.html',
    code: `<p>Run <code>npm start</code></p>
<p>Press <kbd>Ctrl</kbd>+<kbd>S</kbd></p>
<samp>Server started</samp>
<p>Let <var>x</var> be a number</p>
<pre>
line 1
   line 2 keeps spaces
</pre>`,
    fontSize: 26,
  },

  project6: {
    fileName: 'semantic.html',
    code: `<header>
  <nav><a href="#">Home</a></nav>
</header>
<main>
  <article>
    <h2>Semantic page</h2>
    <p>Meaningful structure.</p>
  </article>
</main>
<footer>Made with HTML</footer>`,
    fontSize: 28,
    pageCss: `.page{font-size:24px}${OUTLINE('.page header,.page main,.page footer')}.page article{outline:2px dashed #0891b2;padding:8px;margin:4px 0}`,
  },

  dialog: {
    fileName: 'dialog.html',
    code: `<dialog id="d">
  <p>Hello from a dialog!</p>
  <form method="dialog">
    <button>Close</button>
  </form>
</dialog>
<button onclick="d.showModal()">
  Open
</button>`,
    fontSize: 28,
    pageCss: DIALOG_CSS,
    highlightLines: [1, 7],
    states: [
      {at: 0.66, html: `<h2>My page</h2><p><button>Open</button></p>`},
      {at: 0.74, html: `<h2>My page</h2><p>${withCursor('<button>Open</button>')}</p>`},
      {at: 0.8, html: `<h2>My page</h2><p><button>Open</button></p>${backdrop}<dialog open><p>Hello from a dialog!</p><button>Close</button></dialog>`},
      {at: 0.92, html: `<h2>My page</h2><p><button>Open</button></p>`},
    ],
  },

  entities: {
    fileName: 'entities.html',
    code: `<p>&lt;p&gt; starts a paragraph</p>
<p>5 &lt; 10 &amp; 10 &gt; 5</p>
<p>&copy; 2026 &nbsp; All rights</p>
<p>&euro;50 &#9733; &rarr; &hearts;</p>`,
    fontSize: 26,
    highlightLines: [1, 2],
  },

  emojis: {
    fileName: 'emoji.html',
    code: `<p>Direct: 😀 🚀 🎉</p>
<p>By number: &#128512;</p>
<p>By hex: &#x1F680;</p>`,
    fontSize: 30,
    highlightLines: [2, 3],
  },

  charsets: {
    fileName: 'charset.html',
    code: `<head>
  <meta charset="UTF-8">
</head>
<p>Café in Zürich</p>`,
    fontSize: 30,
    highlightLines: [2],
    states: [
      {at: 0.66, html: `<p>CafÃ© in ZÃ¼rich</p><div style="font:24px sans-serif;color:#b91c1c">✗ without the meta charset line</div>`},
      {at: 0.8, html: `<p>Café in Zürich</p><div style="font:24px sans-serif;color:#15803d">✓ with &lt;meta charset="UTF-8"&gt;</div>`},
    ],
  },

  project7: {
    fileName: 'final.html',
    code: `<header><h1>Hello Page</h1></header>
<main>
  <form onsubmit="d.showModal();
                  return false">
    <input id="n" placeholder="Name">
    <button>Greet me</button>
  </form>
</main>
<dialog id="d">
  <p>Welcome, friend!</p>
  <form method="dialog">
    <button>Close</button>
  </form>
</dialog>`,
    fontSize: 24,
    pageCss: `${DIALOG_CSS}.page{font-size:26px}.page header{background:#6d28d9;color:#fff;padding:2px 18px;border-radius:10px;margin-bottom:14px}.page h1{font-size:34px;margin:8px 0}`,
    typeTo: 0.55,
    states: [
      {at: 0.58, html: `<header><h1>Hello Page</h1></header><main><form><input placeholder="Name"> <button>Greet me</button></form></main>`},
      {at: 0.66, html: `<header><h1>Hello Page</h1></header><main><form><input value="Alex"> <button>Greet me</button></form></main>`},
      {at: 0.76, html: `<header><h1>Hello Page</h1></header><main><form><input value="Alex"> ${withCursor('<button>Greet me</button>')}</form></main>`},
      {at: 0.82, html: `<header><h1>Hello Page</h1></header><main><form><input value="Alex"> <button>Greet me</button></form></main>${backdrop}<dialog open><p>Welcome, friend!</p><button>Close</button></dialog>`},
      {at: 0.94, html: `<header><h1>Hello Page</h1></header><main><form><input value="Alex"> <button>Greet me</button></form></main>`},
    ],
  },
};
