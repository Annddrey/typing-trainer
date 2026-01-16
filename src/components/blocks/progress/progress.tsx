import React from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import CardSection from '@/components/ui/card-section/card-section';
import Title from '@/components/ui/title/title';
import Button from '@/components/ui/button/button';
import { useTheme } from 'styled-components';
import ProgressImg from '@/assets/progress.svg?url';
import { DefaultLink } from '@/components/styled';
import {
  SectionInner,
  TitleWrapper,
  Description,
  StyledImg,
  ButtonWrapper,
} from './styled';

function Progress() {
  const theme = useTheme();

  return (
    <SectionWrapper>
      <CardSection color={theme.colors.surfaceAlt2}>
        <SectionInner>
          <TitleWrapper>
            <Title level={2} size={'medium'}>
              Проверь свои навыки и стань быстрее других
            </Title>
          </TitleWrapper>
          <Description>
            Измерь свою скорость и точность печати в режиме тестирования. Следи
            за прогрессоми участвуй в рейтингах — соревнуйся с другими
            пользователями или с самим собой. Каждый новый результат — шаг
            вперёд.
          </Description>
          <StyledImg src={ProgressImg}></StyledImg>
          <ButtonWrapper>
            <Button as={DefaultLink} isWithArrow to={'#'}>
              Пройти тест
            </Button>
          </ButtonWrapper>
        </SectionInner>
      </CardSection>
    </SectionWrapper>
  );
}

export default Progress;
