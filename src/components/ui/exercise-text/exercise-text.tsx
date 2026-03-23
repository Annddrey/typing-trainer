import React, { forwardRef, useImperativeHandle } from 'react';
import { useTheme } from 'styled-components';
import { useAnimationControls } from 'motion/react';
import TextCursor from '../text-cursor/text-cursor';
import {
  CompletedText,
  StyledExerciseText,
  Text,
  TargetSymbol,
  ErrorHighlight,
} from './styled';

interface ExerciseTextProps {
  completedText: string;
  remainingText: string;
  isCursorBlinks: boolean;
}

const ExerciseText = forwardRef<ExerciseTextRef, ExerciseTextProps>(
  function ExerciseText({ completedText, remainingText, isCursorBlinks }, ref) {
    const targetSymbolErrorAnimation = useAnimationControls();
    const errorHighlightAnimation = useAnimationControls();
    const theme = useTheme();
    const INITIAL_COLOR = theme.colors.textPrimary;
    const targetSymbol = remainingText[0];
    const remainingT = remainingText.slice(1);

    useImperativeHandle(ref, () => ({
      triggerErrorAnimation: () => {
        targetSymbolErrorAnimation.start({
          color: [INITIAL_COLOR, '#ffffff', INITIAL_COLOR],
          transition: { duration: 0.7, ease: 'easeOut' },
        });
        errorHighlightAnimation.start({
          display: ['none', 'block', 'none'],
          scaleX: [0, 1, 0],
          opacity: [0, 1, 0],
          transition: { duration: 0.7, ease: 'easeOut' },
        });
      },
    }));

    return (
      <StyledExerciseText>
        <Text>
          <CompletedText>{completedText}</CompletedText>
          <TargetSymbol animate={targetSymbolErrorAnimation}>
            <TextCursor
              layoutId="cursor"
              transition={{
                type: 'spring',
                stiffness: 800,
                damping: 35,
                mass: 0.5,
              }}
              $isBlink={isCursorBlinks}
            />
            {targetSymbol}
            <ErrorHighlight animate={errorHighlightAnimation} />
          </TargetSymbol>
          {remainingT}
        </Text>
      </StyledExerciseText>
    );
  }
);

export default ExerciseText;
