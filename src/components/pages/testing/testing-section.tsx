import SVGButton from '@/components/ui/svg-button/svg-button';
import Select from '@/components/ui/select/select';
import TextField from '@/components/ui/text-field/text-field';
import ResetImg from '@/assets/reset.svg';
import { usePopupController, useProgramSelectOptions } from '@/utils/hooks';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { wrapText } from '@/utils/helpers';
import useTestingTracker from '@/utils/hooks/testing-tracker';
import { useSaveTestResultMutation } from '@/features/test-results/test-results-api';
import { fetchNewText } from '@/features/testing/testing-slice';
import Popup from '@/components/ui/popup/popup';
import TestingResult from '@/components/blocks/testing-result/testing-result';
import {
  ControlOptionsWrapper,
  RotatingButton,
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
  const currentText = useAppSelector((state) => state.testing.currentText);
  const text = useMemo(() => wrapText(currentText, 35), [currentText]);
  const [saveTestResult] = useSaveTestResultMutation();
  const { layoutOptions, handleSelect, selectedIndex } =
    useProgramSelectOptions();

  const resultPopupRef = useRef(null);
  const handleClose = useCallback(() => handleResetRef.current?.(), []);
  const [isResultPopup, setIsResultPopup] = usePopupController({
    popup: resultPopupRef.current,
    onDownEsc: handleClose,
  });

  const handleCompletion = useCallback(
    (result: TestResult) => {
      saveTestResult(result);
      setIsInputEnabled(false);
      setIsResultPopup(true);
    },
    [saveTestResult, setIsInputEnabled, setIsResultPopup]
  );

  const { accuracy, cpm, targetSymbolCoordinates, isPressedKey, reset } =
    useTestingTracker({
      strings: text,
      timeMs: 10000,
      layoutId: programId,
      onComplete: handleCompletion,
    });

  const handleResetRef = useRef<() => void>(null);
  const handleReset = useCallback(() => {
    dispatch(fetchNewText());
    reset();
    setIsResultPopup(false);
    setIsInputEnabled(true);
  }, [reset, dispatch, setIsResultPopup]);
  handleResetRef.current = handleReset;

  useEffect(() => {
    if (lang !== '') {
      dispatch(fetchNewText());
      reset();
    }
  }, [lang, dispatch, reset]);

  return (
    <>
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

        <TextField
          currentStr={targetSymbolCoordinates[0]}
          currentSymbol={targetSymbolCoordinates[1]}
          strings={text}
          isCursorBlinks={!isPressedKey && isInputEnabled}
        />
      </TestingSectionStyled>

      <Popup
        isActive={isResultPopup}
        ariaLabelledby="results-title"
        ref={resultPopupRef}
        onClickClose={handleReset}
      >
        <TestingResult
          accuracy={accuracy.toString()}
          speed={`${cpm}с/м`}
          onClickAgain={handleReset}
        />
      </Popup>
    </>
  );
}

export default TestingSection;
