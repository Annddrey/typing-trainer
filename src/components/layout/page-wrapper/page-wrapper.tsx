import React from 'react';
import Header from '@/components/layout/header/header';
import Footer from '@/components/layout/footer/footer';
import { Outlet } from 'react-router-dom';
import { StyledMain } from './styled';

function PageWrapper() {
  return (
    <>
      <Header />
      <StyledMain>
        <Outlet />
      </StyledMain>
      <Footer />
    </>
  );
}

export default PageWrapper;
