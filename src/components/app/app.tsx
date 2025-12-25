import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageWrapper from '@/components/layout/page-wrapper/page-wrapper';
import { GlobalStyle } from './styled';
import { AppRoute } from '@/consts';
import MainPage from '@/components/pages/main-page/main-page';
import Program from '../pages/program/program';

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <Routes>
        <Route path={AppRoute.MAIN} element={<PageWrapper />}>
          <Route index element={<MainPage />} />
          <Route path={AppRoute.PROGRAM} element={<Program />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
