import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageWrapper from '@/components/layout/page-wrapper/page-wrapper';
import MainPage from '@/components/pages/main-page/main-page';
import Program from '@/components/pages/program/program';
import { GlobalStyle } from './styled';
import { AppRoute } from '@/consts';
import Exercise from '@/components/pages/exercise/exercise';
import UserProvider from '@/context/user-context/user-context';
import Registration from '../pages/registration/registration';
import Profile from '../pages/profile/profile';
import Testing from '../pages/testing/testing';
import { fetchPrograms } from '@/features/programs/program-slice';
import { useAppDispatch, useAppSelector } from './hooks';
import { useGetUserProgressQuery } from '@/features/progress/progress-api';

function App() {
  const dispatch = useAppDispatch();
  // const user = useAppSelector((state) => state.user.user);
  // useGetUserProgressQuery(undefined, { skip: !user });

  useGetUserProgressQuery();

  useEffect(() => {
    dispatch(fetchPrograms());
  }, [dispatch]);

  return (
    <UserProvider>
      <BrowserRouter>
        <GlobalStyle />
        <Routes>
          <Route path={AppRoute.MAIN} element={<PageWrapper />}>
            <Route index element={<MainPage />} />
            <Route path={AppRoute.PROGRAM} element={<Program />} />
            <Route path={AppRoute.EXERCISE} element={<Exercise />} />
            <Route path={AppRoute.REGISTRATION} element={<Registration />} />
            <Route path={AppRoute.PROFILE} element={<Profile />} />
            <Route path={AppRoute.TESTING} element={<Testing />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
