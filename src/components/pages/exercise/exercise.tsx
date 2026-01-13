import React, { useEffect, useState } from 'react';
import ResetButtonImg from '@/assets/reset.svg';
import KeyBoardButtonImg from '@/assets/keyboard-settings.svg';
import LoadingLine from '@/components/ui/loading-line/loading-line';
import ExerciseText from '@/components/ui/exercise-text/exercise-text';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import {
  ControlOptionsList,
  ControlOptionsListItem,
  ExerciseTextWrapper,
  KeyboardWrapper,
  LoadingLineWrapper,
  RotatingWrapper,
  SectionInner,
} from './styled';
import SVGButton from '@/components/ui/svg-button/svg-button';
import { Li } from '@/components/styled';
import Keyboard from '@/components/ui/keyboard/keyboard';

interface ExerciseProps {
  exerciseText: string;
}

function Exercise({ exerciseText }: ExerciseProps) {
  const [completedTextState, setCompletedText] = useState('');
  const [unfulfilledTextState, setUnfulfilledText] = useState(exerciseText);
  const textLength = completedTextState.length + unfulfilledTextState.length;

  const focusBlur = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const resetHandler = () => {
    setCompletedText('');
    setUnfulfilledText(exerciseText);
    focusBlur();
  };

  const keydownHandler = (evt: KeyboardEvent) => {
    if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

    const pressedKey = evt.key;
    if (pressedKey === unfulfilledTextState[0]) {
      setCompletedText(completedTextState + unfulfilledTextState[0]);
      setUnfulfilledText(unfulfilledTextState.slice(1));
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', keydownHandler);

    return () => document.removeEventListener('keydown', keydownHandler);
  });

  return (
    <SectionWrapper>
      <SectionInner>
        <LoadingLineWrapper>
          <LoadingLine
            progressPercent={(completedTextState.length * 100) / textLength}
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
            <SVGButton
              icon={KeyBoardButtonImg}
              ariaLabel="keyboarad settings"
            />
          </ControlOptionsListItem>
        </ControlOptionsList>

        <ExerciseTextWrapper>
          <ExerciseText
            completedText={completedTextState}
            unfulfilledText={unfulfilledTextState}
          />
        </ExerciseTextWrapper>
        <KeyboardWrapper>
          <Keyboard isColored layout="english" />
        </KeyboardWrapper>
      </SectionInner>
    </SectionWrapper>
  );
}

export default Exercise;
