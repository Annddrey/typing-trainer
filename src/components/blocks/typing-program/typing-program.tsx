import React from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import AchievementRings from '@/components/ui/achievement-rings/achievement-rings';
import { useTheme } from 'styled-components';
import { DefaultLink, Li } from '@/components/styled';
import { AppRoute } from '@/consts';
import {
  DropdownListSection,
  DropdownListSubsection,
  ProgramList,
  StyledSection,
} from './styled';
import { useProgramContext } from '@/context/program-context';

function TypingProgram() {
  const { currentProgram, setCurrentExercisePath } = useProgramContext();
  const theme = useTheme();

  return (
    <StyledSection>
      <SectionWrapper>
        <ProgramList>
          {currentProgram?.sections?.length &&
            currentProgram.sections.map((section, si) => (
              <Li key={section.id}>
                <DropdownListSection
                  titleLevel={2}
                  title={section.name}
                  height={65}
                  isShadow
                  progress={+Math.random().toFixed(2)}
                >
                  {section.subsections &&
                    section.subsections.map((subsection, ssi) => (
                      <Li key={subsection.id}>
                        <DropdownListSubsection
                          titleLevel={3}
                          title={subsection.name}
                          height={40}
                          bgColor={theme.colors.secondaryHover}
                          progress={+Math.random().toFixed(2)}
                        >
                          {subsection.exercises.map((exercise, ei) => {
                            return (
                              <Li key={`${subsection.id}-${ei}`}>
                                <DefaultLink
                                  to={AppRoute.EXERCISE}
                                  state={{ exerciseText: exercise }}
                                  onClick={() =>
                                    setCurrentExercisePath({
                                      sectionIndex: si,
                                      subsectionIndex: ssi,
                                      exerciseIndex: ei,
                                    })
                                  }
                                >
                                  <AchievementRings
                                    oneRing={+Math.random().toFixed(2) > 0.5}
                                    twoRing={+Math.random().toFixed(2) > 0.5}
                                    threeRing={+Math.random().toFixed(2) > 0.5}
                                  />
                                </DefaultLink>
                              </Li>
                            );
                          })}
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
