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
  Message,
  MessageTitle,
  ResultList,
  StyledP,
  StyledResult,
} from './styled';
import Title from '@/components/ui/title/title';

interface ExerciseResultProps {
  numberTypos: number;
  speed: number | null;
  accuracy: number;
  achievements: ExerciseProgress;
  goals: TypingAchievements;
  OnClickReturn: () => void;
  OnNext: () => void;
}

function ExerciseResult({
  numberTypos,
  speed,
  accuracy,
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
          <StatItem
            label="Скорость"
            value={`${speed !== null ? speed : '-'}с/м`}
          />
        </Li>
        <Li>
          <StatItem
            label="Точность"
            value={`${accuracy !== null ? accuracy : '-'}%`}
          />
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
