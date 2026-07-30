import { theme } from '@/themes';
import { HelmetProvider } from 'react-helmet-async';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { AppStore } from '@/app/store';

interface AppProvidersProps {
  store: AppStore;
  helmetContext?: {};
  children: React.ReactNode;
}

function AppProviders({ store, helmetContext, children }: AppProvidersProps) {
  return (
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <HelmetProvider context={helmetContext}>{children}</HelmetProvider>
      </Provider>
    </ThemeProvider>
  );
}

export default AppProviders;
