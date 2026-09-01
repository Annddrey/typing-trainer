import Button from '@/components/ui/button/button';
import {
  CloseButtonWrapper,
  ResultList,
  StyledResult,
  TestingResultTitle,
} from './styled';
import { Li } from '@/components/styled';
import StatItem from '@/components/ui/stat-Item/stat-Item';

interface TestingResultProps {
  numberTypos: number;
  speed: number | null;
  accuracy: number;
  onClickAgain: () => void;
}

function TestingResult({
  numberTypos,
  speed,
  accuracy,
  onClickAgain,
}: TestingResultProps) {
  return (
    <StyledResult>
      <TestingResultTitle>Результат</TestingResultTitle>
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

      <CloseButtonWrapper>
        <Button onClick={onClickAgain} as="button" buttonStyle="secondary">
          Еще раз
        </Button>
      </CloseButtonWrapper>
    </StyledResult>
  );
}

export default TestingResult;
