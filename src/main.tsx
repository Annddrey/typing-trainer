import { hydrateRoot } from 'react-dom/client';
import App from '@/app/app';
import AppProviders from '@/app/app-providers';
import { BrowserRouter } from 'react-router-dom';
import { createAppStore } from './app/store';

const store = createAppStore({
  apiBaseUrl: '',
  preloadedState: window.__PRELOADED_STATE__,
});

hydrateRoot(
  document.getElementById('root')!,
  <BrowserRouter>
    <AppProviders store={store}>
      <App />
    </AppProviders>
  </BrowserRouter>
);
