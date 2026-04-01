import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import ResetImg from '@/assets/reset.svg';
import SVGButton from '@/components/ui/svg-button/svg-button';
import TextField from '@/components/ui/text-field/text-field';
import Select from '@/components/ui/select/select';
import { useProgramSelectOptions } from '@/utils/hooks';
import useTestingTracker from '@/utils/hooks/testing-tracker';
import Popup from '@/components/ui/popup/popup';
import { usePopupController } from '@/utils/hooks';
import { wrapText } from '@/utils/helpers';
import TestingResult from '@/components/blocks/testing-result/testing-result';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { fetchNewText } from '@/features/testing/testing-slice';
import {
  ControlOptionsWrapper,
  GridCell,
  GridHeader,
  GridRow,
  GridTable,
  RotatingButton,
  SelectLayoutWrapper,
  TableWrapper,
  TestingSection,
} from './styled';

function Testing() {
  const dispatch = useAppDispatch();

  const lang = useAppSelector((state) => state.programs.currentProgramLang);
  useEffect(() => {
    if (lang !== '') dispatch(fetchNewText());
  }, [lang, dispatch]);

  const currentText = useAppSelector((state) => state.testing.currentText);
  const text = useMemo(() => wrapText(currentText, 35), [currentText]);
  const resultPopupRef = useRef(null);
  const [isInputEnabled, setIsInputEnabled] = useState(true);
  const { layoutOptions, handleSelect, selectedIndex } =
    useProgramSelectOptions();

  const handleClose = useCallback(() => handleResetRef.current?.(), []);
  const [isResultPopup, setIsResultPopup] = usePopupController({
    popup: resultPopupRef.current,
    onDownEsc: handleClose,
  });
  const handleResetRef = useRef<() => void>(null);

  const handleCompletion = useCallback(() => {
    setIsInputEnabled(false);
    setIsResultPopup(true);
  }, [setIsResultPopup]);
  const { accuracy, cpm, targetSymbolCoordinates, isPressedKey, reset } =
    useTestingTracker({
      strings: text,
      timeMs: 30000,
      onComplete: handleCompletion,
    });

  const handleReset = useCallback(() => {
    reset();
    setIsResultPopup(false);
    setIsInputEnabled(true);
    dispatch(fetchNewText());
  }, [reset, setIsResultPopup, dispatch]);

  handleResetRef.current = handleReset;
  return (
    <>
      <SectionWrapper>
        <TestingSection>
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
        </TestingSection>

        <TableWrapper>
          <GridTable>
            <GridRow>
              <GridHeader>Дата</GridHeader>
              <GridHeader>Точность %</GridHeader>
              <GridHeader>Скорость с/м</GridHeader>
            </GridRow>
            <GridRow>
              <GridCell>16.01.2026</GridCell>
              <GridCell>80</GridCell>
              <GridCell>201</GridCell>
            </GridRow>
            <GridRow>
              <GridCell>09.01.2026</GridCell>
              <GridCell>83</GridCell>
              <GridCell>223</GridCell>
            </GridRow>
            <GridRow>
              <GridCell>20.10.2025</GridCell>
              <GridCell>76</GridCell>
              <GridCell>182</GridCell>
            </GridRow>
            <GridRow>
              <GridCell>18.10.2025</GridCell>
              <GridCell>78</GridCell>
              <GridCell>154</GridCell>
            </GridRow>
            <GridRow>
              <GridCell>28.02.2026</GridCell>
              <GridCell>91</GridCell>
              <GridCell>234</GridCell>
            </GridRow>
          </GridTable>
        </TableWrapper>
      </SectionWrapper>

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

export default Testing;
