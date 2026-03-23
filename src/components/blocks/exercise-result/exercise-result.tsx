import ThreeStartsImg from '@/assets/three-starts.svg';
import LightningImg from '@/assets/lightning.svg';
import StartImg from '@/assets/star.svg';
import { Li } from '@/components/styled';
import Button from '@/components/ui/button/button';
import StatItem from '@/components/ui/stat-Item/stat-Item';
import {
  Achievement,
  AchievementsList,
  AchievementsListItem,
  AchievementText,
  ButtonsWrapper,
  ResultList,
  StyledResult,
} from './styled';

interface ExerciseResultProps {
  cpm: number | null;
  numberTypos: number;
  achievements: ExerciseProgress;
  goals: TypingAchievements;
  OnClickReturn: () => void;
  OnNext: () => void;
}

function ExerciseResult({
  cpm,
  numberTypos,
  achievements,
  goals,
  OnClickReturn,
  OnNext,
}: ExerciseResultProps) {
  return (
    <StyledResult>
      <AchievementsList>
        <AchievementsListItem $isDone={achievements.minMistakes}>
          <Achievement>
            <StartImg aria-hidden="true" focusable="false" />

            <AchievementText>{goals.numberTypos} ошибки</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem $isDone={achievements.noMistakes}>
          <Achievement>
            <ThreeStartsImg aria-hidden="true" focusable="false" />
            <AchievementText>{goals.noTypos}</AchievementText>
          </Achievement>
        </AchievementsListItem>
        <AchievementsListItem $isDone={achievements.targetSpeed}>
          <Achievement>
            <LightningImg aria-hidden="true" focusable="false" />
            <AchievementText>{goals.cpm} с/м</AchievementText>
          </Achievement>
        </AchievementsListItem>
      </AchievementsList>

      <ResultList>
        <Li>
          <StatItem label="Ошибок" value={numberTypos.toString()} />
        </Li>
        <Li>
          <StatItem label="Скорость" value={`${cpm !== null ? cpm : ''}с/м`} />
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
