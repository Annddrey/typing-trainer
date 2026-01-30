import React from 'react';
import ThreeStartsImg from '@/assets/three-starts.svg';
import LightningImg from '@/assets/lightning.svg';
import StartImg from '@/assets/star.svg';
import { Li } from '@/components/styled';
import Button from '@/components/ui/button/button';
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

interface ExerciseResultProps {
  cpm: number | null;
  numberTypos: number;
  achievements: TypingAchievements;
  OnClickReturn: () => void;
  OnNext: () => void;
}

function ExerciseResult({
  cpm,
  numberTypos,
  achievements,
  OnClickReturn,
  OnNext,
}: ExerciseResultProps) {
  return (
    <StyledResult>
      <AchievementsList>
        <AchievementsListItem $isDone={numberTypos <= achievements.numberTypos}>
          <Achievement>
            <StartImg aria-hidden="true" focusable="false" />

            <AchievementText>{achievements.numberTypos} ошибки</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem $isDone={numberTypos === 0}>
          <Achievement>
            <ThreeStartsImg aria-hidden="true" focusable="false" />
            <AchievementText>{achievements.noTypos}</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem $isDone={cpm !== null && cpm >= achievements.cpm}>
          <Achievement>
            <LightningImg aria-hidden="true" focusable="false" />
            <AchievementText>{achievements.cpm} с/м</AchievementText>
          </Achievement>
        </AchievementsListItem>
      </AchievementsList>

      <ResultList>
        <Li>
          <ResultText>
            <span>Ошибок</span>
            <span>{numberTypos}</span>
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
        <Button buttonStyle="primary" onClick={OnNext}>
          Дальше
        </Button>
      </ButtonsWrapper>
    </StyledResult>
  );
}

export default ExerciseResult;
