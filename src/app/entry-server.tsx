import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import AppProviders from './app-providers';
import { store } from '@/app/store';
import App from './app';
import { ServerStyleSheet } from 'styled-components';

export function render(url: string): RenderResult {
  const sheet = new ServerStyleSheet();

  try {
    const html = renderToString(
      sheet.collectStyles(
        <StaticRouter location={url}>
          <AppProviders store={store}>
            <App />
          </AppProviders>
        </StaticRouter>
      )
    );

    const styles = sheet.getStyleTags();

    return { html, styles };
  } finally {
    sheet.seal();
  }
}
