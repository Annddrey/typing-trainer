import React from 'react';
import { StyledHeader } from './styled';
import RingLoading from '@/components/ui/ring-loading/ring-loading';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';

function ProgramHeader() {
  return (
    <StyledHeader>
      <SectionWrapper>
        <RingLoading progress={0.7}>
          <p>lol</p>
        </RingLoading>
      </SectionWrapper>
    </StyledHeader>
  );
}

export default ProgramHeader;
