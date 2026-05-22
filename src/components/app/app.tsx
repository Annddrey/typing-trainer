import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageWrapper from '@/components/layout/page-wrapper/page-wrapper';
import MainPage from '@/components/pages/main-page/main-page';
import Program from '@/components/pages/program/program';
import { GlobalStyle } from './styled';
import { AppRoute } from '@/consts';
import Exercise from '@/components/pages/exercise/exercise';
import Registration from '@/components/pages/registration/registration';
import Profile from '@/components/pages/profile/profile';
import Testing from '@/components/pages/testing/testing';
import { fetchPrograms } from '@/features/programs/program-slice';
import { useAppDispatch, useAppSelector } from './hooks';
import { useGetUserProgressQuery } from '@/features/progress/progress-api';
import { checkAuth } from '@/features/user/user-slice';
import Login from '@/components/pages/login/login';
import PasswordRecoveryFlow from '@/components/pages/password-recovery-flow/password-recovery-flow';
import Theory from '@/components/pages/theory/theory';
import PrivacyPolicy from '@/components/pages/privacy-policy/privacy-policy';
import UserAgreement from '@/components/pages/user-agreement/user-agreement';
import ScrollToTop from '@/components/ui/scroll-to-top/scroll-to-top';

function App() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  useGetUserProgressQuery(undefined, { skip: !user });

  useEffect(() => {
    dispatch(checkAuth());
    dispatch(fetchPrograms());
  }, [dispatch]);

  return (
    <>
      <GlobalStyle />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path={AppRoute.MAIN} element={<PageWrapper />}>
            <Route index element={<MainPage />} />
            <Route path={AppRoute.THEORY} index element={<Theory />} />
            <Route path={AppRoute.PROGRAM} element={<Program />} />
            <Route path={AppRoute.EXERCISE} element={<Exercise />} />
            <Route path={AppRoute.REGISTRATION} element={<Registration />} />
            <Route path={AppRoute.LOGIN} element={<Login />} />
            <Route
              path={AppRoute.PASSWORD}
              element={<PasswordRecoveryFlow />}
            />
            <Route path={AppRoute.PROFILE} element={<Profile />} />
            <Route path={AppRoute.TESTING} element={<Testing />} />
            <Route path={AppRoute.PRIVACY_POLICY} element={<PrivacyPolicy />} />
            <Route path={AppRoute.USER_AGREEMENT} element={<UserAgreement />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
