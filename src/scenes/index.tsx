import React from 'react';
import {demos} from '../data/demos';
import {LiveCodeScene} from '../components/LiveCodeScene';
import {AnatomyScene} from '../components/AnatomyScene';
import {TreeScene} from '../components/TreeScene';
import {CompareScene} from '../components/CompareScene';
import {TabScene} from '../components/TabScene';
import {EditorsScene} from '../components/EditorsScene';
import {UrlEncodeScene} from '../components/UrlEncodeScene';
import {ResponsiveScene} from '../components/ResponsiveScene';
import {RecapScene} from '../components/RecapScene';
import {colors} from '../styles/theme';

export type SceneProps = {title: string; subtitle?: string};
type SceneComponent = React.FC<SceneProps>;

const live = (id: string): SceneComponent => (p) => <LiveCodeScene title={p.title} subtitle={p.subtitle} demo={demos[id]} />;

const registry: Record<string, SceneComponent> = {};
Object.keys(demos).forEach((id) => {
  registry[id] = live(id);
});

registry.editors = EditorsScene;
registry.recap = RecapScene;
registry.urlencode = UrlEncodeScene;

registry.basic = (p) => (
  <TreeScene
    {...p}
    root={{
      label: '<html>',
      children: [
        {label: '<head>', children: [{label: '<title>'}]},
        {label: '<body>', children: [{label: '<h1>'}, {label: '<p>'}]},
      ],
    }}
    notes={['<!DOCTYPE html>', 'head = information', 'body = what people see']}
    width={1100}
  />
);

registry.elements = (p) => (
  <AnatomyScene
    {...p}
    parts={[
      {text: '<p>', label: 'start tag', color: colors.tag},
      {text: 'Hello HTML', label: 'content', color: colors.text},
      {text: '</p>', label: 'end tag', color: colors.tag},
    ]}
    groupLabel="start tag + content + end tag = element"
    previewHtml="<p>Hello HTML</p>"
  />
);

registry.attributes = (p) => (
  <AnatomyScene
    {...p}
    fontSize={56}
    parts={[
      {text: '<a ', label: 'tag name', color: colors.tag},
      {text: 'href', label: 'attribute name', color: colors.attr},
      {text: '=', label: '', color: colors.dim},
      {text: '"https://example.com"', label: 'attribute value', color: colors.str},
      {text: '>Visit</a>', label: 'content + end tag', color: colors.tag},
    ]}
    previewHtml={'<a href="https://example.com">Visit</a>'}
  />
);

registry.icons = (p) => (
  <TabScene
    {...p}
    tabTitle="My Study Page"
    code={`<head>
  <title>My Study Page</title>
  <link rel="icon" href="favicon.svg">
</head>`}
  />
);

registry.filepaths = (p) => (
  <TreeScene
    {...p}
    root={{
      label: 'project/',
      children: [{label: 'index.html'}, {label: 'css/', children: [{label: 'style.css'}]}, {label: 'images/', children: [{label: 'logo.svg'}]}],
    }}
    notes={['src="images/logo.svg"', 'href="css/style.css"', 'src="../images/logo.svg"', 'src="https://site.com/logo.svg"']}
    width={1200}
  />
);

registry.head = (p) => (
  <TreeScene
    {...p}
    root={{label: '<head>', children: [{label: '<title>'}, {label: '<meta>'}, {label: '<link>'}, {label: '<style>'}, {label: '<script>'}]}}
    notes={['<meta charset="UTF-8">', '<meta name="viewport" ...>', 'nothing here is drawn on the page']}
    width={1400}
  />
);

registry.semantics = (p) => (
  <TreeScene
    {...p}
    root={{
      label: '<body>',
      children: [
        {label: '<header>', children: [{label: '<nav>'}]},
        {label: '<main>', children: [{label: '<article>'}, {label: '<section>'}, {label: '<aside>'}]},
        {label: '<footer>'},
      ],
    }}
    notes={['<div> says nothing', '<header> <nav> <main> <footer> say what they are']}
    width={1500}
  />
);

registry.styleguide = (p) => (
  <CompareScene
    {...p}
    leftTitle="Avoid"
    rightTitle="Prefer"
    verdict
    fontSize={32}
    rows={[
      {left: '<IMG SRC=logo.svg>', right: '<img src="logo.svg" alt="Logo">'},
      {left: '<p>Text', right: '<p>Text</p>'},
      {left: '<html>', right: '<html lang="en">'},
      {left: '<div><p>Hi</p></div>', right: '<div>\n  <p>Hi</p>\n</div>'},
    ]}
  />
);

registry.xhtml = (p) => (
  <CompareScene
    {...p}
    leftTitle="HTML5 (forgiving)"
    rightTitle="XHTML (strict XML)"
    fontSize={32}
    rows={[
      {left: '<br>', right: '<br />'},
      {left: '<p>One<p>Two', right: '<p>One</p><p>Two</p>'},
      {left: '<INPUT disabled>', right: '<input disabled="disabled" />'},
      {left: '<a href=home.html>', right: '<a href="home.html">'},
    ]}
  />
);

registry.responsive = (p) => (
  <ResponsiveScene
    {...p}
    code={`<meta name="viewport"
  content="width=device-width,
  initial-scale=1">
<style>
  .cards { display: flex;
           gap: 10px; }
  @media (max-width: 700px) {
    .cards {
      flex-direction: column;
    }
  }
</style>`}
    fontSize={24}
    previewHtml={'<h2>Cards</h2><div class="cards"><div>One</div><div>Two</div><div>Three</div></div>'}
    baseCss=".page .cards{display:flex;gap:10px}.page .cards div{flex:1;background:#e0e7ff;padding:18px;border-radius:10px;text-align:center}"
    mobileCss=".page .cards{flex-direction:column}"
  />
);

registry.project5 = (p) => (
  <ResponsiveScene
    {...p}
    code={`<nav>Home | About | Contact</nav>
<div class="grid">
  <div>1</div> <div>2</div> <div>3</div>
  <div>4</div> <div>5</div> <div>6</div>
</div>
<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 700px) {
    .grid { grid-template-columns: 1fr; }
  }
</style>`}
    fontSize={23}
    previewHtml={'<nav>Home | About | Contact</nav><div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>'}
    baseCss=".page nav{background:#6d28d9;color:#fff;padding:10px 16px;border-radius:10px;margin-bottom:12px;font-size:24px}.page .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.page .grid div{background:#e0e7ff;padding:14px;border-radius:10px;text-align:center}"
    mobileCss=".page .grid{grid-template-columns:1fr}"
  />
);

export const sceneRegistry = registry;
