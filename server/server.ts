import express from 'express';
import { promises as fs } from 'node:fs';
import { createServer } from 'vite';

const app = express();

const vite = await createServer({
  server: {
    middlewareMode: true,
  },
  appType: 'custom',
});

app.use(vite.middlewares);

app.get('/{*splat}', async (req, res) => {
  const appHtml = await fs.readFile('index.html', 'utf-8');
  const transform = await vite.transformIndexHtml(req.originalUrl, appHtml);

  const { render } = await vite.ssrLoadModule('/src/app/entry-server.tsx');
  const { html, styles } = render(req.originalUrl);

  res.send(transform);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`SSR server started: http://localhost:${PORT}`);
});
