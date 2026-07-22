import { HelmetProvider } from 'react-helmet-async';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import { theme } from '@/themes';
import App from '@/components/app/app';
import { Provider } from 'react-redux';
import { store } from './components/app/store';

const rootElement = createRoot(document.getElementById('root')!);
rootElement.render(
  <ThemeProvider theme={theme}>
    <Provider store={store}>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </Provider>
  </ThemeProvider>
);
