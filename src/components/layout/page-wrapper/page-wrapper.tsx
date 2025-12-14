import React from 'react';
import Header from '@/components/layout/header/header';
import Footer from '@/components/layout/footer/footer';
import Promo from '@/components/blocks/promo/promo';
import { StyledMain } from './styled';

function PageWrapper() {
  return (
    <>
      <Header />
      <StyledMain>
        <Promo />
      </StyledMain>
      <Footer />
    </>
  );
}

export default PageWrapper;
