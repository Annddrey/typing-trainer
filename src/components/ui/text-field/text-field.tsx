import React, { useEffect, useRef } from 'react';
import {
  CompletedText,
  StyledText,
  StyledTextField,
  TargetSymbol,
} from './styled';
import TextCursor from '../text-cursor/text-cursor';

interface TextFieldProps {
  strings: string[];
  currentStr: number;
  currentSymbol: number;
  isCursorBlinks?: boolean;
}

function TextField({
  strings,
  currentStr,
  currentSymbol,
  isCursorBlinks = false,
}: TextFieldProps) {
  const currentStrRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const currentElement = currentStrRef.current;
    if (!container || !currentElement) return;

    const containerStyle = getComputedStyle(container);
    const paddingTop = parseFloat(containerStyle.paddingTop);

    const containerRect = container.getBoundingClientRect();
    const elementRect = currentElement.getBoundingClientRect();
    const relativeTop = elementRect.top - containerRect.top;

    const targetScrollTop = container.scrollTop + relativeTop - paddingTop;

    const maxScroll = container.scrollHeight - container.clientHeight;
    container.scrollTop = Math.max(0, Math.min(targetScrollTop, maxScroll));
  }, [currentStr]);

  return (
    <StyledTextField ref={containerRef}>
      <StyledText>
        {strings?.length &&
          strings.map((string, i) => {
            if (currentStr !== i)
              return i < currentStr ? (
                <CompletedText key={i}>{string}</CompletedText>
              ) : (
                <span key={i}>{string}</span>
              );
            else {
              const completedText = string.slice(0, currentSymbol);
              const otherText = string.slice(currentSymbol);
              const targetSymbol = otherText[0];
              const remainingText = otherText.slice(1);
              return (
                <span ref={currentStrRef} key={i}>
                  <CompletedText>{completedText}</CompletedText>
                  <TargetSymbol>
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
                  </TargetSymbol>
                  {remainingText}
                </span>
              );
            }
          })}
      </StyledText>
    </StyledTextField>
  );
}

export default TextField;
