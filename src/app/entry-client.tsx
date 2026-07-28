import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppProviders from '@/app/app-providers';
import { store } from '@/app/store';
import App from '@/app/app';

hydrateRoot(
  document.getElementById('root')!,
  <BrowserRouter>
    <AppProviders store={store}>
      <App />
    </AppProviders>
  </BrowserRouter>
);
