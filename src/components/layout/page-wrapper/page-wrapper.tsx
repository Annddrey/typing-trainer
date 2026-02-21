import React, { useRef } from 'react';
import Header from '@/components/layout/header/header';
import Footer from '@/components/layout/footer/footer';
import { Outlet } from 'react-router-dom';
import { StyledMain } from './styled';
import Popup from '@/components/ui/popup/popup';
import { usePopupController } from '@/hooks';
import Login from '@/components/blocks/login/login';

function PageWrapper() {
  const loginPopupRef = useRef(null);

  const closePopupHandler = () => {};
  const openPopupHandler = () => {};

  const [isActiveLoginPopup, setLoginPopupState] = usePopupController(
    loginPopupRef.current,
    closePopupHandler,
    openPopupHandler
  );

  return (
    <>
      <Header onClickLogin={() => setLoginPopupState(true)} />
      <StyledMain>
        <Outlet />
      </StyledMain>
      <Footer />
      <Popup
        ref={loginPopupRef}
        isActive={isActiveLoginPopup}
        onClickClose={() => setLoginPopupState(false)}
      >
        <Login />
      </Popup>
    </>
  );
}

export default PageWrapper;
