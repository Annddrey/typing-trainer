import { hydrateRoot } from 'react-dom/client';
import App from '@/app/app';
import AppProviders from '@/app/app-providers';
import { BrowserRouter } from 'react-router-dom';
import { createAppStore } from './app/store';
import { persistStore } from 'redux-persist';

const store = createAppStore({
  apiBaseUrl: '',
  preloadedState: window.__PRELOADED_STATE__,
});

const persistor = persistStore(store);

hydrateRoot(
  document.getElementById('root')!,
  <BrowserRouter>
    <AppProviders store={store}>
      <App />
    </AppProviders>
  </BrowserRouter>
);
