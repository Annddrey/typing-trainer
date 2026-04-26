import { forwardRef, useImperativeHandle } from 'react';
import { useTheme } from 'styled-components';
import { useAnimationControls } from 'motion/react';
import TextCursor from '@/components/ui/text-cursor/text-cursor';
import {
  CompletedText,
  ExerciseTextField,
  StyledExerciseText,
  TargetSymbol,
  ErrorHighlight,
} from './styled';

interface ExerciseTextProps {
  completedText: string;
  remainingText: string;
  isCursorBlinks: boolean;
}

const ExerciseText = forwardRef<TypingTextRef, ExerciseTextProps>(
  function ExerciseText({ completedText, remainingText, isCursorBlinks }, ref) {
    const targetSymbolErrorAnimation = useAnimationControls();
    const errorHighlightAnimation = useAnimationControls();
    const targetSymbol = remainingText[0];
    const remainingT = remainingText.slice(1);
    const theme = useTheme();
    const INITIAL_COLOR = theme.colors.textPrimary;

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
      <ExerciseTextField>
        <StyledExerciseText>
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
            <ErrorHighlight animate={errorHighlightAnimation} />
            {targetSymbol}
          </TargetSymbol>
          {remainingT}
        </StyledExerciseText>
      </ExerciseTextField>
    );
  }
);

export default ExerciseText;
