import React from 'react';
import Title from '@/components/ui/title/title';
import {
  Description,
  ImgWrapper,
  StyledArticle,
  StyledImg,
  TextWrapper,
} from './styled';

function FeatureCard({ title, description, src }: Benefit) {
  return (
    <StyledArticle>
      <ImgWrapper>
        <StyledImg src={src} width={800} height={800} alt="" loading="lazy" />
      </ImgWrapper>
      <TextWrapper>
        <Title level={3} size={'small'}>
          {title}
        </Title>
        <Description>{description}</Description>
      </TextWrapper>
    </StyledArticle>
  );
}

export default FeatureCard;
