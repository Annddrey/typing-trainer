import React, { useCallback, useEffect, useRef, useState } from 'react';
import ResetButtonImg from '@/assets/reset.svg';
import SettingsButtonImg from '@/assets/settings.svg';
import ExerciseResult from '@/components/blocks/exercise-result/exercise-result';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import ExerciseText from '@/components/ui/exercise-text/exercise-text';
import LoadingLine from '@/components/ui/loading-line/loading-line';
import SVGButton from '@/components/ui/svg-button/svg-button';
import Keyboard from '@/components/ui/keyboard/keyboard';
import Popup from '@/components/ui/popup/popup';
import KeyboardSettins from '@/components/blocks/keyboard-settings/keyboard-settings';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';
import { RotatingWrapper, VisuallyHiddenText } from '@/components/styled';
import {
  useOnscreenKeyboardSettings,
  usePopupController,
  useTypingTracker,
} from '@/utils/hooks';
import {
  ControlOptionsList,
  ControlOptionsListItem,
  ExerciseTextWrapper,
  KeyboardWrapper,
  LoadingLineWrapper,
  SectionInner,
} from './styled';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { nextExercise } from '@/features/programs/program-slice';
import {
  selectCurrentExercise,
  selectCurrentProgram,
  selectIsLoading,
} from '@/features/programs/program-selectors';
import {
  useGetUserProgressQuery,
  useSaveExerciseProgressMutation,
} from '@/features/progress/progress-api';
import { calculateResults } from '@/utils/helpers';

function Exercise() {
  const dispatch = useAppDispatch();
  const currentExercise = useAppSelector(selectCurrentExercise);
  const currentProgram = useAppSelector(selectCurrentProgram);
  const isLoading = useAppSelector(selectIsLoading);

  const { data: allProgress } = useGetUserProgressQuery();

  const [saveProgress] = useSaveExerciseProgressMutation();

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

  useEffect(() => {
    if (!isLoading && !currentExercise) {
      navigate(AppRoute.PROGRAM, { replace: true });
    }
  }, [isLoading, currentExercise, navigate]);

  const {
    keyboardSettings,
    changeSettingHandler,
    saveHandler,
    cancelSettingHandler,
  } = useOnscreenKeyboardSettings();

  const [isActiveResultPopup, setResultPopupState] = usePopupController(
    resultsPopupRef.current
  );

  const [isActiveSettingsPopup, setSettingsPopupState] = usePopupController(
    settingsPopupRef.current
  );

  const errorHandler = useCallback(() => {
    errorAnimControls.current?.triggerErrorAnimation();
  }, []);

  const onComplete = useCallback(
    (errorCount: number, cpm: number) => {
      if (!currentExercise || !currentProgram || !allProgress) return;

      const programProgress = allProgress.find(
        (p) => p.programId === currentProgram.id
      );

      const prevResult = programProgress?.exercises[currentExercise.id] || {
        minMistakes: false,
        noMistakes: false,
        targetSpeed: false,
      };

      const newResult = calculateResults(
        prevResult,
        errorCount,
        cpm,
        currentExercise.goals
      );

      saveProgress({
        programId: currentProgram.id,
        exerciseId: currentExercise.id,
        ...newResult,
      });

      setResultPopupState(true);
      setIsInputEnabled(false);
      setAchievements(newResult);
    },
    [
      currentExercise,
      currentProgram,
      allProgress,
      saveProgress,
      setResultPopupState,
    ]
  );

  const { completedText, remainingText, errorCount, isPressedKey, cpm, reset } =
    useTypingTracker(
      currentExercise?.text ? currentExercise.text : '',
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
    setIsInputEnabled(true);
  }, [resetHandler, setResultPopupState]);

  const settingsClickHandler = useCallback(() => {
    setSettingsPopupState(true);
    setIsInputEnabled(false);
  }, [setSettingsPopupState]);

  const nextHandler = useCallback(() => {
    dispatch(nextExercise());

    returnHandler();
  }, [dispatch, returnHandler]);

  return (
    currentExercise && (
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
                  (completedText.length * 100) / currentExercise.text.length
                )}
              />
            </LoadingLineWrapper>

            <ControlOptionsList>
              <ControlOptionsListItem>
                <RotatingWrapper>
                  <SVGButton
                    icon={ResetButtonImg}
                    ariaLabel="заново"
                    onClick={resetHandler}
                  />
                </RotatingWrapper>
              </ControlOptionsListItem>

              <ControlOptionsListItem>
                <RotatingWrapper>
                  <SVGButton
                    icon={SettingsButtonImg}
                    ariaLabel="настройки экранной клавиатуры"
                    onClick={settingsClickHandler}
                  />
                </RotatingWrapper>
              </ControlOptionsListItem>
            </ControlOptionsList>

            <ExerciseTextWrapper>
              <ExerciseText
                ref={errorAnimControls}
                completedText={completedText}
                remainingText={remainingText}
                isCursorBlinks={!isPressedKey && isInputEnabled}
              />
            </ExerciseTextWrapper>

            <KeyboardWrapper>
              <Keyboard
                {...keyboardSettings}
                currentKey={remainingText[0]}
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
            onCancel={() => {
              setSettingsPopupState(false);
              cancelSettingHandler();
              setIsInputEnabled(true);
            }}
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
              numberTypos: currentExercise.goals.minMistakes,
              noTypos: 'без ошибок',
              cpm: currentExercise.goals.targetSpeed,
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
