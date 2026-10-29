import React from 'react';
import Title from '@/components/ui/title/title';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import HeroImg from '@/assets/hero-img.jpg';

import { SectionInner, StyledImg, TitleWrapper } from './styled';
import TitleDescription from '@/components/ui/title-description/title-description';

function Promo() {
  return (
    <SectionWrapper>
      <SectionInner>
        <TitleWrapper>
          <Title level={1} size={'big'}>
            Слепая печать.
          </Title>

          <TitleDescription size="big">
            Учитесь быстро и точно печатать.
          </TitleDescription>
        </TitleWrapper>

        <StyledImg
          src={HeroImg}
          width={300}
          height={163}
          alt={'Иллюстрация слепой печати'}
        />
      </SectionInner>
    </SectionWrapper>
  );
}

export default Promo;
