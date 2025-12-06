import React from 'react';
import Header from '@/components/layout/header/header';
import Footer from '@/components/layout/footer/footer';
import Button from '@/components/ui/button/button';
import { StyledPageWrapper, StyledMain } from './styled';

function PageWrapper() {
  return (
    <StyledPageWrapper>
      <Header />
      <StyledMain>
        <Button isWithArrow={true} to={'#'}>
          Узнай, как
        </Button>
      </StyledMain>
      <Footer />
    </StyledPageWrapper>
  );
}

export default PageWrapper;
