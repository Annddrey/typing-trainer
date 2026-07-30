import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import AppProviders from '@/app/app-providers';
import App from './app';
import { ServerStyleSheet } from 'styled-components';
import { AppStore } from '@/app/store';

export function render(
  url: string,
  helmetContext: {},
  store: AppStore
): RenderResult {
  const sheet = new ServerStyleSheet();

  try {
    const html = renderToString(
      sheet.collectStyles(
        <StaticRouter location={url}>
          <AppProviders store={store} helmetContext={helmetContext}>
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
