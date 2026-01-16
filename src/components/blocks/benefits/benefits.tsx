import React from 'react';
import Title from '@/components/ui/title/title';
import { DefaultLink } from '@/components/styled';
import Button from '@/components/ui/button/button';
import FeatureCard from '@/components/ui/feature-card/feature-card';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import {
  StyledSection,
  SectionInner,
  TitleWrapper,
  StyledUl,
  ButtonWrapper,
  StyledLi,
} from './styled';

interface Props {
  benefits: Benefit[];
}

function Benefits({ benefits }: Props) {
  return (
    <StyledSection>
      <SectionWrapper>
        <SectionInner>
          <TitleWrapper>
            <Title level={2} size={'medium'}>
              Почему стоит освоить слепую печать?
            </Title>
          </TitleWrapper>

          <StyledUl>
            {benefits &&
              benefits.map((benefit) => (
                <StyledLi key={benefit.title}>
                  <FeatureCard {...benefit} />
                </StyledLi>
              ))}
          </StyledUl>

          <ButtonWrapper>
            <Button as={DefaultLink} isWithArrow to={'/'}>
              Узнай, как
            </Button>
          </ButtonWrapper>
        </SectionInner>
      </SectionWrapper>
    </StyledSection>
  );
}

export default Benefits;
