import express from 'express';
import { promises as fs } from 'node:fs';
import { config } from './env';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ViteDevServer } from 'vite';

const app = express();

const isProduction = process.env.NODE_ENV === 'production';

let template: string;
let renderPage: typeof import('../src/app/render-page').renderPage;
let vite: ViteDevServer | undefined;

if (!isProduction) {
  const { createServer } = await import('vite');
  template = await fs.readFile('index.html', 'utf-8');
  vite = await createServer({
    server: {
      middlewareMode: true,
    },
    appType: 'custom',
  });
  app.use(vite.middlewares);

  const loadMod = await vite.ssrLoadModule('/src/app/render-page.ts');
  renderPage = loadMod.renderPage as typeof renderPage;
} else {
  template = await fs.readFile('dist/client/index.html', 'utf-8');

  app.use(express.static(resolve('dist/client'), { index: false }));

  const serverEntry = pathToFileURL(resolve('dist/server/render-page.js')).href;

  const loadMod = await import(serverEntry);

  renderPage = loadMod.renderPage;
}

app.get('/{*splat}', async (req, res) => {
  console.log('config.apiUrl: ', config.apiUrl);
  const { helmet, html, styles, store } = await renderPage(
    config.apiUrl,
    req.originalUrl
  );

  const serializedState = JSON.stringify(store.getState()).replace(
    /</g,
    '\\u003c'
  );

  const head = [
    styles,
    helmet.title.toString(),
    helmet.priority.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
    helmet.script.toString(),
    helmet.style.toString(),
    helmet.base.toString(),
    helmet.noscript.toString(),
  ].join('');

  const currentTemplate = isProduction
    ? template
    : await vite!.transformIndexHtml(req.originalUrl, template);

  const page = currentTemplate
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html)
    .replace(
      '<!--app-store-->',
      `<script>
      window.__PRELOADED_STATE__ = ${serializedState};
    </script>`
    );

  res.send(page);
});

app.listen(config.port, () => {
  console.log(`SSR server started: http://localhost:${config.port}`);
});
