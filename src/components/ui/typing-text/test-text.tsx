import {
  forwardRef,
  Fragment,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { useTheme } from 'styled-components';
import TextCursor from '@/components/ui/text-cursor/text-cursor';
import { useAnimationControls } from 'motion/react';
import {
  CompletedText,
  RemainingText,
  StyledWord,
  StyledTestText,
  TestTextField,
  ScrollArea,
  ErrorHighlight,
  TargetSymbol,
} from './styled';

interface TextFieldProps {
  words: string[];
  currentWord: number;
  currentSymbol: number;
  isCursorBlinks?: boolean;
}

const TestText = forwardRef<TypingTextRef, TextFieldProps>(function TestText(
  { words, currentWord, currentSymbol, isCursorBlinks = false },
  ref
) {
  const currentWordRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const currentElement = currentWordRef.current;
    if (!container || !currentElement) return;

    const containerStyle = getComputedStyle(container);
    const paddingTop = parseFloat(containerStyle.paddingTop);

    const containerRect = container.getBoundingClientRect();
    const elementRect = currentElement.getBoundingClientRect();
    const relativeTop = elementRect.top - containerRect.top;

    const targetScrollTop = container.scrollTop + relativeTop - paddingTop;

    const maxScroll = container.scrollHeight - container.clientHeight;

    container.scrollTop = Math.max(0, Math.min(targetScrollTop, maxScroll));
  }, [currentWord]);

  const theme = useTheme();
  const INITIAL_COLOR = theme.colors.textPrimary;
  const targetSymbolErrorAnimation = useAnimationControls();
  const errorHighlightAnimation = useAnimationControls();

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
    <TestTextField>
      <ScrollArea ref={containerRef}>
        <StyledTestText>
          {words?.length &&
            words.map((word, index) => {
              const hasSpace = word.endsWith(' ');
              const cleanWord = hasSpace ? word.slice(0, -1) : word;

              let content;

              if (index < currentWord) {
                content = <CompletedText>{cleanWord}</CompletedText>;
              } else if (index === currentWord) {
                const completedText = cleanWord.slice(0, currentSymbol);
                const currentSymbolText = cleanWord.slice(
                  currentSymbol,
                  currentSymbol + 1
                );
                const remainingText = cleanWord.slice(currentSymbol + 1);

                content = (
                  <StyledWord>
                    <CompletedText>{completedText}</CompletedText>
                    <TargetSymbol
                      animate={targetSymbolErrorAnimation}
                      ref={currentWordRef}
                    >
                      <ErrorHighlight />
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
                      {currentSymbolText}
                      <ErrorHighlight animate={errorHighlightAnimation} />
                    </TargetSymbol>
                    <RemainingText>{remainingText}</RemainingText>
                  </StyledWord>
                );
              } else {
                content = <RemainingText>{cleanWord}</RemainingText>;
              }

              return (
                <Fragment key={index}>
                  {content}
                  {hasSpace && <span> </span>}
                </Fragment>
              );
            })}
        </StyledTestText>
      </ScrollArea>
    </TestTextField>
  );
});

export default TestText;
