import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import { theme } from '@/themes';
import App from '@/components/app/app';

const rootElement = createRoot(document.getElementById('root')!);
rootElement.render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>
);
