import React from 'react';
import Header from '@/components/layout/header/header';
import Footer from '@/components/layout/footer/footer';
import Button from '@/components/ui/button/button';
import { StyledMain } from './styled';

function PageWrapper() {
  return (
    <>
      <Header />
      <StyledMain></StyledMain>
      <Footer />
    </>
  );
}

export default PageWrapper;
