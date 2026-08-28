import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { useAppSelector } from '@/app/hooks';
import { selectCurrentProgram } from '@/features/programs/program-selectors';
import { ProgramList, StyledSection } from './styled';
import ProgramSection from './program-section';
import { Li } from '@/components/styled';
import { useDropdownStates } from '@/utils/hooks';

function TypingProgram() {
  const currentProgram = useAppSelector(selectCurrentProgram);

  const { toggle, getIsOpen } = useDropdownStates();

  return (
    <StyledSection>
      <SectionWrapper>
        <ProgramList>
          {currentProgram?.sections?.length &&
            currentProgram.sections.map((section) => {
              const sectionId = `section-${currentProgram.id}-${section.id}`;
              return (
                <Li key={section.id}>
                  <ProgramSection
                    section={section}
                    programId={currentProgram.id}
                    isOpen={getIsOpen(sectionId)}
                    onOpenChange={() => toggle(sectionId)}
                    toggle={toggle}
                    getIsOpen={getIsOpen}
                  />
                </Li>
              );
            })}
        </ProgramList>
      </SectionWrapper>
    </StyledSection>
  );
}

export default TypingProgram;
