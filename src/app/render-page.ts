import { fetchPrograms } from '@/features/programs/program-slice';
import { createAppStore } from './store';
import { HelmetServerState } from 'react-helmet-async';
import { render } from './entry-server';

export async function renderPage(apiBaseUrl: string, pageUrl: string) {
  console.log('apiBaseUrl: ', apiBaseUrl);
  const store = createAppStore({ apiBaseUrl });
  await store.dispatch(fetchPrograms());

  const helmetContext: { helmet: HelmetServerState } = {} as {
    helmet: HelmetServerState;
  };

  const { html, styles } = render(pageUrl, helmetContext, store);

  return { helmet: helmetContext.helmet, html, styles, store };
}
