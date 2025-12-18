import React from 'react';
import Header from '@/components/layout/header/header';
import Footer from '@/components/layout/footer/footer';
import Promo from '@/components/blocks/promo/promo';
import { StyledMain } from './styled';
import benefits from '@/components/mocks/benefits-cards';
import Benefits from '@/components/blocks/benefits/benefits';
import Training from '@/components/blocks/training/training';
import Progress from '@/components/blocks/progress/progress';

function PageWrapper() {
  return (
    <>
      <Header />
      <StyledMain>
        <Promo />
        <Benefits benefits={benefits} />
        <Training />
        <Progress />
      </StyledMain>
      <Footer />
    </>
  );
}

export default PageWrapper;
