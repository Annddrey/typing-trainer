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
  cpm: number | null;
  numErrors: number;
  errorCountForAchieving: number;
  speedForAchieving: number;
  OnClickReturn: () => void;
}

function ExerciseResult({
  cpm,
  numErrors,
  errorCountForAchieving,
  speedForAchieving,
  OnClickReturn,
}: ExerciseResultProps) {
  return (
    <StyledResult>
      <AchievementsList>
        <AchievementsListItem $isDone={numErrors <= errorCountForAchieving}>
          <Achievement>
            <StartImg aria-hidden="true" focusable="false" />

            <AchievementText>{errorCountForAchieving} ошибки</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem $isDone={numErrors === 0}>
          <Achievement>
            <ThreeStartsImg aria-hidden="true" focusable="false" />
            <AchievementText>без ошибок</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem
          $isDone={cpm !== null && cpm >= speedForAchieving}
        >
          <Achievement>
            <LightningImg aria-hidden="true" focusable="false" />
            <AchievementText>{speedForAchieving} с/м</AchievementText>
          </Achievement>
        </AchievementsListItem>
      </AchievementsList>

      <ResultList>
        <Li>
          <ResultText>
            <span>Ошибок</span>
            <span>{numErrors}</span>
          </ResultText>
        </Li>
        <Li>
          <ResultText>
            <span>Скорость</span>
            <span>{cpm !== null ? cpm : ''}с/м</span>
          </ResultText>
        </Li>
      </ResultList>

      <ButtonsWrapper>
        <Button type="button" buttonStyle="secondary" onClick={OnClickReturn}>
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
