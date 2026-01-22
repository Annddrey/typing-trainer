import React, { useCallback, useRef } from 'react';
import { useTypingTracker } from '@/hooks/typing-tracker';
import { usePopupManagement } from '@/hooks/popup-management';
import ResetButtonImg from '@/assets/reset.svg';
import SettingsButtonImg from '@/assets/settings.svg';
import ExerciseResult from '@/components/blocks/exercise-result/exercise-result';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import ExerciseText, {
  ExerciseTextRef,
} from '@/components/ui/exercise-text/exercise-text';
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
  const errorAnimControls = useRef<ExerciseTextRef>(null);
  const resultsPopupRef = useRef<HTMLDialogElement>(null);
  const { isActivePopup, setPopupState } = usePopupManagement(
    resultsPopupRef.current
  );

  const errorHandler = useCallback(() => {
    errorAnimControls.current?.triggerErrorAnimation();
  }, []);

  const onComplete = useCallback(() => {
    setPopupState(true);
  }, [setPopupState]);

  const {
    completedText,
    unfulfilledText,
    errorCount,
    isPressedKey,
    cpm,
    reset,
  } = useTypingTracker(exerciseText, errorHandler, onComplete);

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
          <VisuallyHiddenText as={'h1'}>
            Упражнение слепой печати
          </VisuallyHiddenText>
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
              ref={errorAnimControls}
              completedText={completedText}
              unfulfilledText={unfulfilledText}
              isTextInput={isPressedKey}
            />
          </ExerciseTextWrapper>

          <KeyboardWrapper>
            <Keyboard
              desiredKey={unfulfilledText[0]}
              isColored={false}
              layout="english"
            />
          </KeyboardWrapper>
        </SectionInner>
      </SectionWrapper>

      <Popup
        isActive={isActivePopup}
        ariaLabelledby="results-title"
        ref={resultsPopupRef}
      >
        <VisuallyHiddenText id="results-title" as={'h2'}>
          Результаты
        </VisuallyHiddenText>
        <ExerciseResult
          cpm={cpm}
          numErrors={errorCount}
          errorCountForAchieving={2}
          speedForAchieving={220}
          OnClickReturn={() => {
            resetHandler();
            setPopupState(false);
          }}
        />
      </Popup>
    </>
  );
}

export default Exercise;
