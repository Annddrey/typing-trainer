import React, { useCallback, useState } from 'react';
import { useTypingTracker } from '@/hooks/useTypingTracker';
import ResetButtonImg from '@/assets/reset.svg';
import SettingsButtonImg from '@/assets/settings.svg';
import ExerciseResult from '@/components/blocks/exercise-result/exercise-result';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import ExerciseText from '@/components/ui/exercise-text/exercise-text';
import LoadingLine from '@/components/ui/loading-line/loading-line';
import SVGButton from '@/components/ui/svg-button/svg-button';
import { VisuallyHiddenText } from '@/components/styled';
import Keyboard from '@/components/ui/keyboard/keyboard';
import Popup from '@/components/ui/popup/popup';
import {
  ControlOptionsList,
  ControlOptionsListItem,
  ExerciseTextWrapper,
  KeyboardWrapper,
  LoadingLineWrapper,
  RotatingWrapper,
  SectionInner,
} from './styled';

interface ExerciseProps {
  exerciseText: string;
}

function Exercise({ exerciseText }: ExerciseProps) {
  const [isActivePopup, setPupupState] = useState(false);
  const { completedText, unfulfilledText, reset, isPressedKey, cpm } =
    useTypingTracker(
      exerciseText,
      useCallback(() => setPupupState(true), [])
    );

  const resetHandler = useCallback(() => {
    reset();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [reset]);

  return (
    <>
      <SectionWrapper>
        <SectionInner>
          <LoadingLineWrapper>
            <LoadingLine
              progressPercent={
                (completedText.length * 100) / exerciseText.length
              }
            />
          </LoadingLineWrapper>

          <ControlOptionsList>
            <ControlOptionsListItem>
              <RotatingWrapper>
                <SVGButton
                  icon={ResetButtonImg}
                  ariaLabel="reset"
                  onClick={resetHandler}
                />
              </RotatingWrapper>
            </ControlOptionsListItem>

            <ControlOptionsListItem>
              <RotatingWrapper>
                <SVGButton
                  icon={SettingsButtonImg}
                  ariaLabel="keyboarad settings"
                />
              </RotatingWrapper>
            </ControlOptionsListItem>
          </ControlOptionsList>

          <ExerciseTextWrapper>
            <ExerciseText
              completedText={completedText}
              unfulfilledText={unfulfilledText}
              isTextInput={isPressedKey}
            />
          </ExerciseTextWrapper>

          <KeyboardWrapper>
            <Keyboard isColored={false} layout="english" />
          </KeyboardWrapper>
        </SectionInner>
      </SectionWrapper>

      <Popup isActive={isActivePopup} onClickClose={() => setPupupState(false)}>
        <VisuallyHiddenText as={'h2'}>Результат</VisuallyHiddenText>
        <ExerciseResult
          cpm={cpm}
          numErrors={0}
          numErrrorsForAchieving={2}
          speedForAchieving={220}
          OnClickReturn={() => {
            resetHandler();
            setPupupState(false);
          }}
        />
      </Popup>
    </>
  );
}

export default Exercise;
