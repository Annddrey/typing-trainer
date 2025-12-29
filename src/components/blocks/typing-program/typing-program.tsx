import React from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import typingProgram from '@/mocks/typing-program';
import AchievementRings from '@/components/ui/achievement-rings/achievement-rings';
import { theme } from '@/themes';
import { Li } from '@/components/styled';
import {
  DropdownListSection,
  DropdownListSubsection,
  ProgramList,
  StyledSection,
} from './styled';

interface TypingProgramProps {
  program: typeof typingProgram;
}

function TypingProgram({ program }: TypingProgramProps) {
  return (
    <StyledSection>
      <SectionWrapper>
        <ProgramList>
          {program.sections &&
            program.sections.map((section) => (
              <Li key={section.id}>
                <DropdownListSection title={section.name} height={80} isShadow>
                  {section.subsections &&
                    section.subsections.map((subsection) => (
                      <Li key={subsection.id}>
                        <DropdownListSubsection
                          title={subsection.name}
                          height={60}
                          bgColor={theme.colors.secondaryHover}
                        >
                          {subsection.exercises.map((exercise, i) => (
                            <Li key={`${subsection.id}-${i}`}>
                              <AchievementRings />
                            </Li>
                          ))}
                        </DropdownListSubsection>
                      </Li>
                    ))}
                </DropdownListSection>
              </Li>
            ))}
        </ProgramList>
      </SectionWrapper>
    </StyledSection>
  );
}

export default TypingProgram;
