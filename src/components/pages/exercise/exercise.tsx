import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import KeyboardSettins from '@/components/blocks/keyboard-settings/keyboard-settings';
import { useProgramContext } from '@/context/program-context/program-context';
import { useProgressContext } from '@/context/progress-context/progress-context';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';
import {
  useOnscreenKeyboardSettings,
  usePopupController,
  useTypingTracker,
} from '@/hooks';
import {
  ControlOptionsList,
  ControlOptionsListItem,
  ExerciseTextWrapper,
  KeyboardWrapper,
  LoadingLineWrapper,
  RotatingWrapper,
  SectionInner,
} from './styled';

function Exercise() {
  const { nextExercise, getCurrentExercise, getExercise, isLoading } =
    useProgramContext();
  const { updateExerciseProgress } = useProgressContext();
  const navigate = useNavigate();
  const errorAnimControls = useRef<ExerciseTextRef>(null);
  const resultsPopupRef = useRef<HTMLDialogElement>(null);
  const settingsPopupRef = useRef<HTMLDialogElement>(null);
  const [isInputEnabled, setIsInputEnabled] = useState(true);
  const [achievements, setAchievements] = useState<ExerciseProgress>({
    minMistakes: false,
    noMistakes: false,
    targetSpeed: false,
  });
  const [exercise, setExercise] = useState(getCurrentExercise());

  useEffect(() => {
    if (!isLoading && !exercise) {
      navigate(AppRoute.PROGRAM, { replace: true });
    }
  }, [exercise, isLoading, navigate]);

  const {
    keyboardSettings,
    changeSettingHandler,
    saveHandler,
    cancelSettingHandler,
  } = useOnscreenKeyboardSettings();

  const popupOpenHandler = () => {
    setIsInputEnabled(false);
  };

  const resultPopupСloseHandler = () => {
    setIsInputEnabled(true);
  };

  const settingsPopupСloseHandler = () => {
    setIsInputEnabled(true);
    cancelSettingHandler();
  };

  const [isActiveResultPopup, setResultPopupState] = usePopupController(
    resultsPopupRef.current,
    popupOpenHandler,
    resultPopupСloseHandler
  );

  const [isActiveSettingsPopup, setSettingsPopupState] = usePopupController(
    settingsPopupRef.current,
    popupOpenHandler,
    settingsPopupСloseHandler
  );

  const errorHandler = useCallback(() => {
    errorAnimControls.current?.triggerErrorAnimation();
  }, []);

  const exerciseId = exercise?.id;

  const onComplete = useCallback(
    (errorCount: number, cpm: number) => {
      if (!exerciseId) return;
      setResultPopupState(true);

      const progress = updateExerciseProgress(exerciseId, errorCount, cpm);
      if (progress) setAchievements(progress);
    },
    [exerciseId, setResultPopupState, updateExerciseProgress]
  );

  const {
    completedText,
    unfulfilledText,
    errorCount,
    isPressedKey,
    cpm,
    reset,
  } = useTypingTracker(
    exercise?.text ? exercise?.text : '',
    isInputEnabled,
    errorHandler,
    onComplete
  );

  const resetHandler = useCallback(() => {
    reset();
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
  }, [reset]);

  const returnHandler = useCallback(() => {
    resetHandler();
    setResultPopupState(false);
  }, [resetHandler, setResultPopupState]);

  const settingsClickHandler = useCallback(() => {
    setSettingsPopupState(true);
  }, [setSettingsPopupState]);

  const nextHandler = useCallback(() => {
    const nextExerciseId = nextExercise();

    if (!nextExerciseId) console.warn('nextExercise returned undefined');
    else setExercise(getExercise(nextExerciseId));

    returnHandler();
  }, [nextExercise, setExercise, returnHandler, getExercise]);

  return (
    exercise && (
      <>
        <SectionWrapper>
          <SectionInner>
            <VisuallyHiddenText as={'h1'}>
              Упражнение слепой печати
            </VisuallyHiddenText>
            <LoadingLineWrapper>
              <LoadingLine
                ariaLabel="Прогресс выполнения"
                progressPercent={Math.round(
                  (completedText.length * 100) / exercise.text.length
                )}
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
                    onClick={settingsClickHandler}
                  />
                </RotatingWrapper>
              </ControlOptionsListItem>
            </ControlOptionsList>

            <ExerciseTextWrapper>
              <ExerciseText
                ref={errorAnimControls}
                completedText={completedText}
                unfulfilledText={unfulfilledText}
                isCursorBlinks={isPressedKey || !isInputEnabled}
              />
            </ExerciseTextWrapper>

            <KeyboardWrapper>
              <Keyboard
                {...keyboardSettings}
                currentKey={unfulfilledText[0]}
                layout="english"
              />
            </KeyboardWrapper>
          </SectionInner>
        </SectionWrapper>

        <Popup isActive={isActiveSettingsPopup} ref={settingsPopupRef}>
          <KeyboardSettins
            newKeyboardSettings={keyboardSettings}
            onChangeSettings={changeSettingHandler}
            onSave={() => {
              saveHandler();
              setSettingsPopupState(false);
            }}
            onCancel={() => setSettingsPopupState(false)}
          />
        </Popup>

        <Popup
          isActive={isActiveResultPopup}
          ariaLabelledby="results-title"
          ref={resultsPopupRef}
        >
          <VisuallyHiddenText id="results-title" as={'h2'}>
            Результаты
          </VisuallyHiddenText>
          <ExerciseResult
            cpm={cpm}
            numberTypos={errorCount}
            achievements={achievements}
            goals={{
              numberTypos: exercise.goals.minMistakes,
              noTypos: 'без ошибок',
              cpm: exercise.goals.targetSpeed,
            }}
            OnClickReturn={returnHandler}
            OnNext={nextHandler}
          />
        </Popup>
      </>
    )
  );
}

export default Exercise;
