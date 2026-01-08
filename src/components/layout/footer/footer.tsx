import React from 'react';
import { P } from '@/components/styled';
import { FooterWrapper, StyledFooter } from './styled';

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
