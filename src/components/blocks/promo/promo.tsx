import React from 'react';
import Title from '@/components/ui/title/title';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import {
  SectionInner,
  StyledDescription,
  StyledKeyboard,
  StyledSection,
  TitleWrapper,
} from './styled';

function Promo() {
  return (
    <StyledSection>
      <SectionWrapper>
        <SectionInner>
          <TitleWrapper>
            <Title level={1} size={'big'}>
              Освой слепую печать — печатай уверенно и легко
            </Title>
          </TitleWrapper>

          <StyledDescription>
            Слепая печать — это способ набирать текст, не глядя на клавиатуру.
            Ты используешь все пальцы, движения становятся автоматическими, а
            внимание остаётся на смысле слов.
          </StyledDescription>
          <StyledKeyboard />
        </SectionInner>
      </SectionWrapper>
    </StyledSection>
  );
}

export default Promo;
