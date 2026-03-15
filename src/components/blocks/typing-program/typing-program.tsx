import React from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import AchievementRings from '@/components/ui/achievement-rings/achievement-rings';
import { useProgressContext } from '@/context/progress-context/progress-context';
import { useTheme } from 'styled-components';
import { DefaultLink, Li } from '@/components/styled';
import { AppRoute } from '@/consts';
import { useAppSelector } from '@/components/app/hooks';
import { selectCurrentProgram } from '@/features/programs/program-selectors';
import { useDispatch } from 'react-redux';
import {
  DropdownListSection,
  DropdownListSubsection,
  ProgramList,
  StyledSection,
} from './styled';
import { setCurrentExerciseId } from '@/features/programs/program-slice';

function TypingProgram() {
  const dispatch = useDispatch();
  const currentProgram = useAppSelector(selectCurrentProgram);
  console.log(currentProgram);

  const { getExerciseProgress, getSectionProgress, getSubsectionProgress } =
    useProgressContext();
  const theme = useTheme();

  return (
    <StyledSection>
      <SectionWrapper>
        <ProgramList>
          {currentProgram?.sections?.length &&
            currentProgram.sections.map((section) => (
              <Li key={section.id}>
                <DropdownListSection
                  titleLevel={2}
                  title={section.name}
                  height={65}
                  isShadow
                  progress={getSectionProgress(section.id)}
                >
                  {section.subsections &&
                    section.subsections.map((subsection) => (
                      <Li key={subsection.id}>
                        <DropdownListSubsection
                          titleLevel={3}
                          title={subsection.name}
                          height={40}
                          bgColor={theme.colors.secondaryHover}
                          progress={getSubsectionProgress(
                            section.id,
                            subsection.id
                          )}
                        >
                          {subsection.exercises.map((exercise, ei) => {
                            const exerciseProgress = getExerciseProgress(
                              exercise.id
                            );
                            if (!exerciseProgress)
                              console.warn('exerciseProgress = undefined');

                            return (
                              <Li key={`${subsection.id}-${ei}`}>
                                <DefaultLink
                                  to={AppRoute.EXERCISE}
                                  onClick={() =>
                                    dispatch(setCurrentExerciseId(exercise.id))
                                  }
                                >
                                  <AchievementRings
                                    oneRing={exerciseProgress?.minMistakes}
                                    twoRing={exerciseProgress?.noMistakes}
                                    threeRing={exerciseProgress?.targetSpeed}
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
