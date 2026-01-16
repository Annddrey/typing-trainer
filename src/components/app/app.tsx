import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageWrapper from '@/components/layout/page-wrapper/page-wrapper';
import MainPage from '@/components/pages/main-page/main-page';
import Program from '@/components/pages/program/program';
import { GlobalStyle } from './styled';
import { AppRoute } from '@/consts';
import Exercise from '@/components/pages/exercise/exercise';

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <Routes>
        <Route path={AppRoute.MAIN} element={<PageWrapper />}>
          <Route index element={<MainPage />} />
          <Route path={AppRoute.PROGRAM} element={<Program />} />
          <Route
            path={AppRoute.EXERCISE}
            element={
              <Exercise exerciseText="aaaandrey mesch andrey mesch andrey mesch" />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
