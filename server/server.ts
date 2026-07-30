import express from 'express';
import { promises as fs } from 'node:fs';
import { createServer } from 'vite';
import { config } from './env';
import { HelmetServerState } from 'react-helmet-async';

const app = express();

const vite = await createServer({
  server: {
    middlewareMode: true,
  },
  appType: 'custom',
});

app.use(vite.middlewares);

app.get('/{*splat}', async (req, res) => {
  const indexHtml = await fs.readFile('index.html', 'utf-8');
  const transformIndex = await vite.transformIndexHtml(
    req.originalUrl,
    indexHtml
  );

  const { render } = await vite.ssrLoadModule('/src/app/entry-server.tsx');
  const { createAppStore } = await vite.ssrLoadModule('/src/app/store.ts');
  const { fetchPrograms } = await vite.ssrLoadModule(
    '/src/features/programs/program-slice.ts'
  );

  const store = createAppStore({ apiBaseUrl: config.apiUrl });
  await store.dispatch(fetchPrograms());
  const helmetContext: { helmet: HelmetServerState } = {} as {
    helmet: HelmetServerState;
  };

  const { html, styles } = render(req.originalUrl, helmetContext, store);

  const { helmet } = helmetContext;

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

  const page = transformIndex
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
