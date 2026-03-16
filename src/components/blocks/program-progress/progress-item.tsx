import LoadingLine from '@/components/ui/loading-line/loading-line';
import { LayoutName, PercentText, ProgressBarWrapper } from './styled';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { selectProgramProgress } from '@/features/progress/progress-selectors';
import { selectProgram } from '@/features/programs/program-slice';
import { AppRoute } from '@/consts';

interface ProgramProgressProps {
  programId: number;
  programs: TypingProgram[];
}

function ProgressItem({ programId, programs }: ProgramProgressProps) {
  const dispatch = useAppDispatch();
  const progress = useAppSelector((state) =>
    selectProgramProgress(state, programId)
  );
  return (
    <>
      <LayoutName
        to={AppRoute.PROGRAM}
        onClick={() => dispatch(selectProgram(programId))}
      >
        {programs.find((program) => program.id === programId)?.name}
      </LayoutName>
      <ProgressBarWrapper>
        <LoadingLine progressPercent={progress} />
        <PercentText>{progress + '%'}</PercentText>
      </ProgressBarWrapper>
    </>
  );
}

export default ProgressItem;
