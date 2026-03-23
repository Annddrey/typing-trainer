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
  accuracy?: string;
  speed?: string;
  onClickAgain: () => void;
}

function TestingResult({
  accuracy = '0',
  speed = '0с/м',
  onClickAgain,
}: TestingResultProps) {
  return (
    <StyledResult>
      <TestingResultTitle>Результат</TestingResultTitle>
      <ResultList>
        <Li>
          <StatItem label="Точность" value={`${accuracy}%`} />
        </Li>

        <Li>
          <StatItem label="Скорость" value={speed.toString()} />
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
