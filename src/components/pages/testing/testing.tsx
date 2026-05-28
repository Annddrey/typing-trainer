import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { useAppSelector } from '@/components/app/hooks';
import { useGetTestResultsQuery } from '@/features/test-results/test-results-api';
import TestingSection from './testing-section';
import {
  GridCell,
  GridHeader,
  GridRow,
  GridTable,
  TableWrapper,
} from './styled';
import SEO from '@/components/SEO';
import { AppRoute } from '@/consts';

function Testing() {
  const user = useAppSelector((state) => state.user.user);
  const currentProgramId = useAppSelector(
    (state) => state.programs.currentProgramId
  );
  const isSkip = currentProgramId === null || !user;
  const { data: testResults } = useGetTestResultsQuery(
    { layoutId: currentProgramId!, size: 5 },
    { skip: isSkip }
  );

  return (
    <>
      <SEO
        title="Тестирование скорости и точности печати"
        description="Прохождение теста скорости печати на Flikky."
        canonicalUrl={AppRoute.TESTING}
        robots="noindex, nofollow"
      />

      <SectionWrapper>
        {currentProgramId !== null ? (
          <TestingSection programId={currentProgramId} />
        ) : (
          ''
        )}

        {isSkip ? (
          ''
        ) : (
          <TableWrapper>
            <GridTable>
              <GridRow>
                <GridHeader>Дата</GridHeader>
                <GridHeader>Точность %</GridHeader>
                <GridHeader>Скорость с/м</GridHeader>
              </GridRow>
              {testResults?.map((result) => (
                <GridRow key={result.id}>
                  <GridCell>
                    {new Date(result.createdAt).toLocaleDateString('ru-RU')}
                  </GridCell>
                  <GridCell>{result.accuracy}</GridCell>
                  <GridCell>{result.cpm}</GridCell>
                </GridRow>
              ))}
            </GridTable>
          </TableWrapper>
        )}
      </SectionWrapper>
    </>
  );
}

export default Testing;
