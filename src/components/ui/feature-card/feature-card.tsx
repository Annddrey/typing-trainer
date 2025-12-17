import React from 'react';
import Title from '../title/title';
import { Description, StyledArticle, StyledImg, TitleWrapper } from './styled';

function FeatureCard({ src, title, description }: Benefit) {
  return (
    <StyledArticle>
      <StyledImg src={src} alt={title} />

      <TitleWrapper>
        <Title level={3} size={'verySmall'}>
          {title}
        </Title>
      </TitleWrapper>

      <Description>{description}</Description>
    </StyledArticle>
  );
}

export default FeatureCard;
