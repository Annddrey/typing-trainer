import StarImg from '@/assets/star.svg';
import LightningImg from '@/assets/lightning.svg';
import { VisuallyHiddenText } from '@/components/styled';
import { useGetBestResultsQuery } from '@/features/test-results/test-results-api';
import { useAppSelector } from '@/components/app/hooks';
import { selectAllPrograms } from '@/features/programs/program-selectors';
import {
  GridCell,
  GridHeader,
  GridRow,
  GridTable,
  IconWrapper,
  IndicatorText,
  IndicatorWrapper,
  StyledCard,
} from './styled';

function SkillTable() {
  const { data: bestResults } = useGetBestResultsQuery();
  const programs = useAppSelector(selectAllPrograms);

  return (
    <StyledCard>
      <VisuallyHiddenText as="h2">Ваши навыки</VisuallyHiddenText>
      <GridTable>
        <GridRow>
          <GridHeader>Раскладка</GridHeader>
          <GridHeader>
            <IndicatorWrapper>
              <IconWrapper>
                <StarImg />
              </IconWrapper>
              <IndicatorText>Точность %</IndicatorText>
            </IndicatorWrapper>
          </GridHeader>
          <GridHeader>
            <IndicatorWrapper>
              <IconWrapper>
                <LightningImg />
              </IconWrapper>
              <IndicatorText>Скорость с/м</IndicatorText>
            </IndicatorWrapper>
          </GridHeader>
        </GridRow>

        {bestResults?.map((result) => {
          const program = programs.find((p) => p.id === result.layoutId);
          return (
            <GridRow key={result.id}>
              <GridCell>{`${program?.name}  (${program?.layoutName})`}</GridCell>
              <GridCell>{result.accuracy}</GridCell>
              <GridCell>{result.cpm}</GridCell>
            </GridRow>
          );
        })}
      </GridTable>
    </StyledCard>
  );
}

export default SkillTable;
