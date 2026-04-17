import React from 'react';
import Title from '../title/title';
import { Description, ImgWrapper, StyledArticle, TextWrapper } from './styled';

function FeatureCard({ title, description }: Benefit) {
  return (
    <StyledArticle>
      <ImgWrapper></ImgWrapper>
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
