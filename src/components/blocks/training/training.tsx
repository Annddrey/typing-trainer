import React from 'react';
import Title from '@/components/ui/title/title';
import Button from '@/components/ui/button/button';
import CardSection from '@/components/ui/card-section/card-section';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { DefaultLink } from '@/components/styled';
import {
  TitleWrapper,
  Description,
  ButtonWrapper,
  SectionInner,
} from './styled';
import { AppRoute } from '@/consts';

function Training() {
  return (
    <SectionWrapper>
      <CardSection>
        <SectionInner>
          <TitleWrapper>
            <Title level={2} size={'medium'}>
              Тренируйся с умом — шаг за шагом к скорости и точности
            </Title>
          </TitleWrapper>

          <Description>
            Наши тренажёры созданы для эффективного обучения на конкретной
            раскладке клавиатуры. Продуманная структура упражнений помогает
            закрепить правильные движения и развить уверенность в наборе. Просто
            занимайся регулярно — и результат придёт естественно.
          </Description>

          <ButtonWrapper>
            <Button as={DefaultLink} isWithArrow to={AppRoute.PROGRAM}>
              Перейти к тренажёрам
            </Button>
          </ButtonWrapper>
        </SectionInner>
      </CardSection>
    </SectionWrapper>
  );
}

export default Training;
