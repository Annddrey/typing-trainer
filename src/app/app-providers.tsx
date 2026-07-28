import { theme } from '@/themes';
import { HelmetProvider } from 'react-helmet-async';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { AppStore } from '@/app/store';

interface AppProvidersProps {
  store: AppStore;
  children: React.ReactNode;
}

function AppProviders({ store, children }: AppProvidersProps) {
  return (
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <HelmetProvider>{children}</HelmetProvider>
      </Provider>
    </ThemeProvider>
  );
}

export default AppProviders;
