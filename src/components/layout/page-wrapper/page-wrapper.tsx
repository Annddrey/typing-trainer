import React from 'react';
import Header from '@/components/layout/header/header';
import Footer from '@/components/layout/footer/footer';
import { StyledPageWrapper, StyledMain } from './styled';

function PageWrapper() {
  return (
    <StyledPageWrapper>
      <Header />
      <StyledMain></StyledMain>
      <Footer />
    </StyledPageWrapper>
  );
}

export default PageWrapper;
