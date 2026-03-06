import React from 'react';
import LoadingLine from '@/components/ui/loading-line/loading-line';
import Card from '@/components/ui/card/card';
import { useProgramContext } from '@/context/program-context/program-context';
import { useProgressContext } from '@/context/progress-context/progress-context';
import {
  CardTitle,
  LayoutList,
  LayoutListItem,
  LayoutName,
  PercentText,
  ProgramProgressCardInner,
  ProgressBarWrapper,
} from './styled';

function ProgramProgress() {
  const { progress, totalProgramProgress } = useProgressContext();
  const { programs } = useProgramContext();

  return (
    <Card>
      <ProgramProgressCardInner>
        <CardTitle size="small" level={2}>
          Прогресс тренажеров
        </CardTitle>

        <LayoutList>
          {progress.map((programProgress) => {
            const progrss = totalProgramProgress(programProgress.programId);
            return (
              <LayoutListItem key={programProgress.programId}>
                <LayoutName to={'#'}>
                  {
                    programs.find(
                      (program) => program.id === programProgress.programId
                    )?.name
                  }
                </LayoutName>

                <ProgressBarWrapper>
                  <LoadingLine progressPercent={progrss} />
                  <PercentText>{progrss + '%'}</PercentText>
                </ProgressBarWrapper>
              </LayoutListItem>
            );
          })}
        </LayoutList>
      </ProgramProgressCardInner>
    </Card>
  );
}

export default ProgramProgress;
