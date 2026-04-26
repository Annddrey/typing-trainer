import { useTheme } from 'styled-components';
import { DropdownListSubsection } from './styled';
import { useAppSelector } from '@/components/app/hooks';
import { selectSubsectionProgress } from '@/features/progress/progress-selectors';
import ProgramItem from './program-item';
import { Li } from '@/components/styled';

interface ProgramSubsectionProps {
  subsection: ProgramSubsection;
  programId: number;
  sectionId: number;
}

function ProgramSubsection({
  subsection,
  programId,
  sectionId,
}: ProgramSubsectionProps) {
  const progress = useAppSelector((state) =>
    selectSubsectionProgress(state, programId, sectionId, subsection.id)
  );

  const theme = useTheme();

  return (
    <DropdownListSubsection
      titleLevel={3}
      title={subsection.name}
      height={40}
      bgColor={theme.colors.secondaryHover}
      progress={progress}
    >
      {subsection.exercises.map((exercise, ei) => {
        return (
          <Li key={`${subsection.id}-${ei}`}>
            <ProgramItem
              programId={programId}
              exerciseId={exercise.id}
              number={ei + 1}
              name={`${subsection.name}`}
            />
          </Li>
        );
      })}
    </DropdownListSubsection>
  );
}

export default ProgramSubsection;
