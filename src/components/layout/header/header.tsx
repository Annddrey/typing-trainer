import React from 'react';
import Logo from '@/components/ui/logo/logo';
import Nav from '@/components/layout/nav/nav';
import { StyledHeader, HeaderWrapper } from './styled';
import SectionWrapper from '../section-wrapper/section-wrapper';

function Header() {
  return (
    <StyledHeader>
      <SectionWrapper>
        <HeaderWrapper>
          <Logo />
          <Nav />
        </HeaderWrapper>
      </SectionWrapper>
    </StyledHeader>
  );
}

export default Header;
