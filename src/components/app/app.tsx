import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import PageWrapper from '@/components/layout/page-wrapper/page-wrapper';
import { GlobalStyle } from './styled';

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <PageWrapper />
    </BrowserRouter>
  );
}

export default App;
