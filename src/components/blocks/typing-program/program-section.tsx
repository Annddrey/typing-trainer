import { Li } from '@/components/styled';
import { DropdownListSection } from './styled';
import ProgramSubsection from './program-subsection';
import { useAppSelector } from '@/components/app/hooks';
import { selectSectionProgress } from '@/features/progress/progress-selectors';

interface ProgramSectionProps {
  section: ProgramSection;
  programId: number;
}

function ProgramSection({ section, programId }: ProgramSectionProps) {
  const progress = useAppSelector((state) =>
    selectSectionProgress(state, programId, section.id)
  );
  return (
    <DropdownListSection
      titleLevel={2}
      title={section.name}
      height={65}
      isShadow
      progress={progress}
    >
      {section.subsections &&
        section.subsections.map((subsection) => (
          <Li key={subsection.id}>
            {
              <ProgramSubsection
                subsection={subsection}
                programId={programId}
                sectionId={section.id}
              />
            }
          </Li>
        ))}
    </DropdownListSection>
  );
}

export default ProgramSection;
