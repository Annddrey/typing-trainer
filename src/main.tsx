import { createRoot } from 'react-dom/client';
import App from '@/app/app';
import { store } from '@/app/store';
import AppProviders from '@/app/app-providers';
import { BrowserRouter } from 'react-router-dom';

const rootElement = createRoot(document.getElementById('root')!);

rootElement.render(
  <BrowserRouter>
    <AppProviders store={store}>
      <App />
    </AppProviders>
  </BrowserRouter>
);
