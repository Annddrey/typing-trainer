import React from 'react';
import ThreeStartsImg from '@/assets/three-starts.svg';
import LightningImg from '@/assets/lightning.svg';
import StartImg from '@/assets/star.svg';
import { DefaultLink, Li } from '@/components/styled';
import {
  Achievement,
  AchievementsList,
  AchievementsListItem,
  AchievementText,
  ButtonsWrapper,
  ResultList,
  ResultText,
  StyledResult,
} from './styled';
import Button from '@/components/ui/button/button';

interface ExerciseResultProps {
  speed: number;
  numberErrors: number;
  achievements: {
    one: boolean;
    two: boolean;
    three: boolean;
  };
  OnClickReturn: () => void;
}

function ExerciseResult({
  speed,
  numberErrors,
  achievements,
  OnClickReturn,
}: ExerciseResultProps) {
  return (
    <StyledResult>
      <AchievementsList>
        <AchievementsListItem $isDone={achievements.one}>
          <Achievement>
            <StartImg aria-hidden="true" focusable="false" />

            <AchievementText>3 ошибки</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem $isDone={achievements.two}>
          <Achievement>
            <ThreeStartsImg aria-hidden="true" focusable="false" />
            <AchievementText>без ошибок</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem $isDone={achievements.three}>
          <Achievement>
            <LightningImg aria-hidden="true" focusable="false" />
            <AchievementText>100 с/м</AchievementText>
          </Achievement>
        </AchievementsListItem>
      </AchievementsList>

      <ResultList>
        <Li>
          <ResultText>
            <span>Ошибок</span>
            <span>2</span>
          </ResultText>
        </Li>
        <Li>
          <ResultText>
            <span>Скорость</span>
            <span>89с/м</span>
          </ResultText>
        </Li>
      </ResultList>

      <ButtonsWrapper>
        <Button buttonStyle="secondary" onClick={OnClickReturn}>
          Еще раз
        </Button>
        <Button as={DefaultLink} buttonStyle="primary" to="#">
          Дальше
        </Button>
      </ButtonsWrapper>
    </StyledResult>
  );
}

export default ExerciseResult;
