import SVGButton from '@/components/ui/svg-button/svg-button';
import Select from '@/components/ui/select/select';
import TestText from '@/components/ui/typing-text/test-text';
import ResetImg from '@/assets/reset.svg';
import {
  usePopupController,
  useProgramSelectOptions,
  useTypingTracker,
} from '@/utils/hooks';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { activeElementBlur, normalizeText } from '@/utils/helpers';
import { useSaveTestResultMutation } from '@/features/test-results/test-results-api';
import { fetchNewText } from '@/features/testing/testing-slice';
import Popup from '@/components/ui/popup/popup';
import TestingResult from '@/components/blocks/testing-result/testing-result';
import Alert from '@/components/ui/alert/alert';
import {
  AlertWrapper,
  ControlOptionsWrapper,
  RotatingButton,
  Section,
  SelectLayoutWrapper,
  TestingSectionStyled,
} from './styled';

interface TestingSectionProps {
  programId: number;
}

function TestingSection({ programId }: TestingSectionProps) {
  const dispatch = useAppDispatch();
  const [isInputEnabled, setIsInputEnabled] = useState(true);
  const lang = useAppSelector((state) => state.programs.currentProgramLang);
  const [saveTestResult] = useSaveTestResultMutation();
  const errorAnimControls = useRef<TypingTextRef>(null);
  const { layoutOptions, handleSelect, selectedIndex } =
    useProgramSelectOptions();
  const isTextLoading = useAppSelector((state) => state.testing.isLoading);
  const text = useAppSelector((state) => state.testing.currentText);
  const normalizedText = useMemo(() => {
    return normalizeText(text);
  }, [text]);

  const resultPopupRef = useRef(null);
  const handleClose = useCallback(() => handleResetRef.current?.(), []);
  const [isResultPopup, setIsResultPopup] = usePopupController({
    popup: resultPopupRef.current,
    onDownEsc: handleClose,
  });

  const handleCompletion = useCallback(
    (result: TypingResult) => {
      saveTestResult({
        layoutId: programId,
        cpm: result.speed,
        accuracy: result.accuracy,
      });
      setIsInputEnabled(false);
      setIsResultPopup(true);
    },
    [saveTestResult, setIsInputEnabled, setIsResultPopup, programId]
  );

  const handleTypo = useCallback(() => {
    errorAnimControls.current?.triggerErrorAnimation();
  }, []);

  const {
    completedText,
    remainingText,
    isPressedKey,
    cpm,
    accuracy,
    numberTypos,
    reset,
    error,
  } = useTypingTracker({
    text: normalizedText,
    timeMs: 60000,
    isInputEnabled,
    onType: handleTypo,
    onComplete: handleCompletion,
  });

  const handleResetRef = useRef<() => void>(null);
  const handleReset = useCallback(() => {
    dispatch(fetchNewText());
    reset();
    activeElementBlur();
    setIsResultPopup(false);
    setIsInputEnabled(true);
  }, [reset, dispatch, setIsResultPopup]);
  handleResetRef.current = handleReset;

  useEffect(() => {
    if (lang !== '') {
      dispatch(fetchNewText());
    }
  }, [lang, dispatch]);

  return (
    <Section>
      <AlertWrapper>
        <Alert role="status" isOff={!error}>
          {error}
        </Alert>
      </AlertWrapper>

      <TestingSectionStyled>
        <ControlOptionsWrapper>
          <RotatingButton>
            <SVGButton
              onClick={handleReset}
              icon={ResetImg}
              ariaLabel="начать заново"
            />
          </RotatingButton>

          <SelectLayoutWrapper>
            <Select
              name="Раскладка"
              options={layoutOptions}
              onSelected={handleSelect}
              selectedOptionIndex={selectedIndex}
            />
          </SelectLayoutWrapper>
        </ControlOptionsWrapper>

        <TestText
          ref={errorAnimControls}
          completedText={completedText}
          remainingText={remainingText}
          isCursorBlinks={!isPressedKey && isInputEnabled}
          isLoading={isTextLoading}
        />
      </TestingSectionStyled>

      <Popup
        isActive={isResultPopup}
        ariaLabelledby="results-title"
        ref={resultPopupRef}
        onClickClose={handleReset}
      >
        <TestingResult
          numberTypos={numberTypos}
          accuracy={accuracy}
          speed={cpm}
          onClickAgain={handleReset}
        />
      </Popup>
    </Section>
  );
}

export default TestingSection;
