import React from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { useAppSelector } from '@/components/app/hooks';
import { selectCurrentProgram } from '@/features/programs/program-selectors';
import { ProgramList, StyledSection } from './styled';
import ProgramSection from './program-section';
import { Li } from '@/components/styled';

function TypingProgram() {
  const currentProgram = useAppSelector(selectCurrentProgram);

  return (
    <StyledSection>
      <SectionWrapper>
        <ProgramList>
          {currentProgram?.sections?.length &&
            currentProgram.sections.map((section) => (
              <Li key={section.id}>
                <ProgramSection
                  section={section}
                  programId={currentProgram.id}
                />
              </Li>
            ))}
        </ProgramList>
      </SectionWrapper>
    </StyledSection>
  );
}

export default TypingProgram;
