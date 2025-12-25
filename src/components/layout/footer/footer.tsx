import React from 'react';
import { FooterWrapper, StyledFooter } from './styled';
import { P } from '@/components/styled';

function Footer() {
  return (
    <StyledFooter>
      <FooterWrapper>
        <P style={{ margin: 'auto' }}>Сopyright</P>
      </FooterWrapper>
    </StyledFooter>
  );
}

export default Footer;
