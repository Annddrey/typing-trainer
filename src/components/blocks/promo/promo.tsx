import React from 'react';
import Title from '@/components/ui/title/title';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import HeroImg from '@/assets/hero-img.jpg';

import { SectionInner, StyledImg, TitleWrapper } from './styled';
import Description from '@/components/ui/description/description';

function Promo() {
  return (
    <SectionWrapper>
      <SectionInner>
        <TitleWrapper>
          <Title level={1} size={'big'}>
            Слепая печать.
          </Title>

          <Description size="big">Учитесь быстро и точно печатать.</Description>
        </TitleWrapper>

        <StyledImg src={HeroImg} />
      </SectionInner>
    </SectionWrapper>
  );
}

export default Promo;
