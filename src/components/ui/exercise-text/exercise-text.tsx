import React, { forwardRef, useImperativeHandle } from 'react';
import { useTheme } from 'styled-components';
import { useAnimationControls } from 'motion/react';
import {
  CompletedText,
  StyledExerciseText,
  TextCursor,
  Text,
  UnfulfilledText,
  UnfulfilledFirstSymbol,
  ErrorHighlight,
} from './styled';

export interface ExerciseTextRef {
  triggerErrorAnimation: () => void;
}

interface ExerciseTextProps {
  completedText: string;
  unfulfilledText: string;
  isCursorBlinks: boolean;
}

const ExerciseText = forwardRef<ExerciseTextRef, ExerciseTextProps>(
  function ExerciseText(
    { completedText, unfulfilledText, isCursorBlinks },
    ref
  ) {
    const unfulfilledFirstSymbolAnimation = useAnimationControls();
    const errorHighlightAnimation = useAnimationControls();
    const theme = useTheme();
    const INITIAL_COLOR = theme.colors.textPrimary;
    const unfulfilledFirstSymbol = unfulfilledText[0];
    const remainingText = unfulfilledText.slice(1);

    useImperativeHandle(ref, () => ({
      triggerErrorAnimation: () => {
        unfulfilledFirstSymbolAnimation.start({
          color: [INITIAL_COLOR, '#ffffff', INITIAL_COLOR],
          transition: { duration: 0.7, ease: 'easeOut' },
        });
        errorHighlightAnimation.start({
          display: ['none', 'inline', 'none'],
          scaleX: [0, 1, 0],
          opacity: [0, 1, 0],
          transition: { duration: 0.7, ease: 'easeOut' },
        });
      },
    }));

    return (
      <StyledExerciseText>
        <Text>
          <CompletedText>
            {completedText}
            <TextCursor $isBlink={!isCursorBlinks} />
          </CompletedText>
          <UnfulfilledFirstSymbol animate={unfulfilledFirstSymbolAnimation}>
            {unfulfilledFirstSymbol}
            <ErrorHighlight animate={errorHighlightAnimation} />
          </UnfulfilledFirstSymbol>
          <UnfulfilledText>{remainingText}</UnfulfilledText>
        </Text>
      </StyledExerciseText>
    );
  }
);

export default ExerciseText;
