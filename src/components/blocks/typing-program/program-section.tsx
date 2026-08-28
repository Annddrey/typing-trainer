import { Li } from '@/components/styled';
import { DropdownListSection } from './styled';
import ProgramSubsection from './program-subsection';
import { useAppSelector } from '@/app/hooks';
import { selectSectionProgress } from '@/features/progress/progress-selectors';

interface ProgramSectionProps {
  section: ProgramSection;
  programId: number;
  isOpen: boolean;
  onOpenChange: () => void;
  toggle: (is: string) => void;
  getIsOpen: (id: string) => boolean;
}

function ProgramSection({
  section,
  programId,
  isOpen,
  onOpenChange,
  toggle,
  getIsOpen,
}: ProgramSectionProps) {
  const progress = useAppSelector((state) =>
    selectSectionProgress(state, programId, section.id)
  );
  return (
    <DropdownListSection
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      titleLevel={2}
      title={section.name}
      height={65}
      isShadow
      progress={progress}
    >
      {section.subsections &&
        section.subsections.map((subsection) => {
          const subsectionId = `section-${programId}-${section.id}-${subsection.id}`;
          return (
            <Li key={subsection.id}>
              {
                <ProgramSubsection
                  subsection={subsection}
                  programId={programId}
                  sectionId={section.id}
                  isOpen={getIsOpen(subsectionId)}
                  onOpenChange={() => toggle(subsectionId)}
                />
              }
            </Li>
          );
        })}
    </DropdownListSection>
  );
}

export default ProgramSection;
