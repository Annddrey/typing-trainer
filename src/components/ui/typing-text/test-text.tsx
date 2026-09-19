import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useTheme } from 'styled-components';
import TextCursor from '@/components/ui/text-cursor/text-cursor';
import { useAnimate } from 'motion/react';
import {
  CompletedText,
  StyledTestText,
  TestTextField,
  ScrollArea,
  ErrorHighlight,
  TargetSymbol,
} from './styled';
import { typoAnimation } from './typing-animations';

interface TextFieldProps {
  completedText: string;
  remainingText: string;
  isCursorBlinks?: boolean;
  isLoading?: boolean;
}

const TestText = forwardRef<TypingTextRef, TextFieldProps>(function TestText(
  { completedText, remainingText, isCursorBlinks = false, isLoading = false },
  ref
) {
  const currentSymbolRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const targetSymbol = remainingText[0];
  const remainingT = remainingText.slice(1);

  useEffect(() => {
    const container = containerRef.current;
    const currentElement = currentSymbolRef.current;
    if (!container || !currentElement) return;

    const containerStyle = getComputedStyle(container);
    const paddingTop = parseFloat(containerStyle.paddingTop);

    const targetScrollTop = currentElement.offsetTop - paddingTop;
    const maxScroll = container.scrollHeight - container.clientHeight;

    container.scrollTop = Math.max(0, Math.min(targetScrollTop, maxScroll));
  }, [remainingText]);

  const theme = useTheme();
  const INITIAL_COLOR = theme.colors.textPrimary;

  const [scope, animate] = useAnimate();

  useImperativeHandle(ref, () => ({
    triggerErrorAnimation: () => typoAnimation(animate, INITIAL_COLOR),
  }));

  return (
    <TestTextField>
      <ScrollArea ref={containerRef}>
        {isLoading ? null : (
          <StyledTestText ref={scope}>
            <CompletedText>{completedText}</CompletedText>
            <TargetSymbol ref={currentSymbolRef} className="symbol">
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
          </StyledTestText>
        )}
      </ScrollArea>
    </TestTextField>
  );
});

export default TestText;
