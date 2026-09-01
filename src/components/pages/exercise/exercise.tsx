import React, { useCallback, useEffect, useRef, useState } from 'react';
import ResetButtonImg from '@/assets/reset.svg';
import SettingsButtonImg from '@/assets/settings.svg';
import ExerciseResult from '@/components/blocks/exercise-result/exercise-result';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import ExerciseText from '@/components/ui/typing-text/exercise-text';
import LoadingLine from '@/components/ui/loading-line/loading-line';
import SVGButton from '@/components/ui/svg-button/svg-button';
import Keyboard from '@/components/ui/keyboard/keyboard';
import Popup from '@/components/ui/popup/popup';
import KeyboardSettins from '@/components/blocks/keyboard-settings/keyboard-settings';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';
import { RotatingWrapper, VisuallyHiddenText } from '@/components/styled';
import { nextExercise } from '@/features/programs/program-slice';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { activeElementBlur, calculateResults } from '@/utils/helpers';
import {
  useScreenKeyboardSettings,
  usePopupController,
  useTypingTracker,
} from '@/utils/hooks';
import {
  selectCurrentExercise,
  selectCurrentProgram,
  selectIsLoading,
} from '@/features/programs/program-selectors';
import { useSaveExerciseProgressMutation } from '@/features/progress/progress-api';
import { updateExerciseProgress } from '@/features/progress/progress-slice';
import { selectAllProgressData } from '@/features/progress/progress-selectors';
import {
  AlertWrapper,
  ControlOptionsList,
  ControlOptionsListItem,
  ExerciseTextWrapper,
  KeyboardWrapper,
  LoadingLineWrapper,
  PageWrapper,
  SectionInner,
} from './styled';
import Alert from '@/components/ui/alert/alert';
import SEO from '@/components/SEO';

function Exercise() {
  const dispatch = useAppDispatch();
  const currentExercise = useAppSelector(selectCurrentExercise);
  const currentProgram = useAppSelector(selectCurrentProgram);
  const allProgress = useAppSelector(selectAllProgressData);
  const isLoading = useAppSelector(selectIsLoading);
  const user = useAppSelector((state) => state.user.user);
  const [isInputEnabled, setIsInputEnabled] = useState(true);
  const [achievements, setAchievements] = useState<ExerciseProgress>({
    minMistakes: false,
    noMistakes: false,
    targetSpeed: false,
  });
  const errorAnimControls = useRef<TypingTextRef>(null);
  const resultsPopupRef = useRef<HTMLDialogElement>(null);
  const settingsPopupRef = useRef<HTMLDialogElement>(null);
  const [saveProgress] = useSaveExerciseProgressMutation();

  const navigate = useNavigate();
  useEffect(() => {
    if (!isLoading && !currentExercise) {
      navigate(AppRoute.PROGRAM, { replace: true });
    }
  }, [isLoading, currentExercise, navigate]);

  const {
    currentSetttings,
    changeSettingHandler,
    saveSettingHandler,
    cancelSettingHandler,
  } = useScreenKeyboardSettings();

  const escPopupResultHandler = useCallback(
    () => setIsInputEnabled(true),
    [setIsInputEnabled]
  );
  const [isActiveResultPopup, setResultPopupState] = usePopupController({
    popup: resultsPopupRef.current,
    onDownEsc: escPopupResultHandler,
  });

  const escPopupSettingsHandler = useCallback(() => {
    setIsInputEnabled(true);
    cancelSettingHandler();
  }, [cancelSettingHandler]);
  const [isActiveSettingsPopup, setSettingsPopupState] = usePopupController({
    popup: settingsPopupRef.current,
    onDownEsc: escPopupSettingsHandler,
  });

  const typoHandler = useCallback(() => {
    errorAnimControls.current?.triggerErrorAnimation();
  }, []);

  const completeHandler = useCallback(
    (result: ExerciseResault) => {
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
        result,
        currentExercise.goals
      );

      if (user) {
        saveProgress({
          programId: currentProgram.id,
          exerciseId: currentExercise.id,
          ...newResult,
        });
      } else {
        dispatch(
          updateExerciseProgress({
            programId: currentProgram.id,
            exerciseId: currentExercise.id,
            results: newResult,
          })
        );
      }

      setResultPopupState(true);
      setIsInputEnabled(false);
      setAchievements(newResult);
    },
    [
      allProgress,
      currentExercise,
      dispatch,
      currentProgram,
      saveProgress,
      setResultPopupState,
      user,
    ]
  );

  const {
    completedText,
    remainingText,
    numberTypos,
    accuracy,
    cpm,
    isPressedKey,
    reset,
    error,
  } = useTypingTracker({
    text: currentExercise ? currentExercise.text : '',
    isInputEnabled,
    onType: typoHandler,
    onComplete: completeHandler,
  });

  const resetHandler = useCallback(() => {
    reset();
    activeElementBlur();
  }, [reset]);

  const returnHandler = useCallback(() => {
    resetHandler();
    setResultPopupState(false);
    setIsInputEnabled(true);
  }, [resetHandler, setResultPopupState]);

  const settingsClickHandler = useCallback(() => {
    activeElementBlur();
    setSettingsPopupState(true);
    setIsInputEnabled(false);
  }, [setSettingsPopupState]);

  const nextHandler = useCallback(() => {
    dispatch(nextExercise());

    returnHandler();
  }, [dispatch, returnHandler]);

  return (
    <>
      <SEO
        title="Упражнение"
        description="Выполнение упражнения по слепой печати на Flikky."
        canonicalUrl={AppRoute.EXERCISE}
        robots="noindex, nofollow"
      />

      {currentExercise && (
        <>
          <SectionWrapper>
            <PageWrapper>
              <AlertWrapper>
                <Alert role="status" isOff={!error}>
                  {error}
                </Alert>
              </AlertWrapper>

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
                    {...currentSetttings}
                    currentKey={remainingText[0]}
                    layout={currentProgram?.layoutName}
                  />
                </KeyboardWrapper>
              </SectionInner>
            </PageWrapper>
          </SectionWrapper>

          <Popup isActive={isActiveSettingsPopup} ref={settingsPopupRef}>
            <KeyboardSettins
              keyboardSettings={currentSetttings}
              onChangeSettings={changeSettingHandler}
              onSave={() => {
                saveSettingHandler();
                setSettingsPopupState(false);
                setIsInputEnabled(true);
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
              speed={cpm}
              numberTypos={numberTypos}
              achievements={achievements}
              accuracy={accuracy}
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
      )}
    </>
  );
}

export default Exercise;
