import { forwardRef, useImperativeHandle } from 'react';
import { useTheme } from 'styled-components';
import { useAnimate } from 'motion/react';
import TextCursor from '@/components/ui/text-cursor/text-cursor';
import {
  CompletedText,
  ExerciseTextField,
  TargetSymbol,
  ErrorHighlight,
  StyledExerciseText,
} from './styled';
import { typoAnimation } from './typing-animations';

interface ExerciseTextProps {
  completedText: string;
  remainingText: string;
  isCursorBlinks: boolean;
}

const ExerciseText = forwardRef<TypingTextRef, ExerciseTextProps>(
  function ExerciseText({ completedText, remainingText, isCursorBlinks }, ref) {
    const targetSymbol = remainingText[0];
    const remainingT = remainingText.slice(1);
    const theme = useTheme();
    const INITIAL_COLOR = theme.colors.textPrimary;
    const [scope, animate] = useAnimate();

    useImperativeHandle(ref, () => ({
      triggerErrorAnimation: () => {
        typoAnimation(animate, INITIAL_COLOR);
      },
    }));

    return (
      <ExerciseTextField>
        <StyledExerciseText ref={scope}>
          <CompletedText>{completedText}</CompletedText>
          <TargetSymbol className="symbol">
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
            <ErrorHighlight className="error-highlight" />
            {targetSymbol}
          </TargetSymbol>
          {remainingT}
        </StyledExerciseText>
      </ExerciseTextField>
    );
  }
);

export default ExerciseText;
