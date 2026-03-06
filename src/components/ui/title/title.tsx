import React from 'react';
import type { DefaultTheme } from 'styled-components';
import { StyledTitle } from './styled';

export type HeadingTag = 1 | 2 | 3 | 4 | 5 | 6;
export type TitleSize = keyof DefaultTheme['typography']['titleSizes'];

interface TitleProps {
  level: HeadingTag;
  size?: TitleSize;
  children: React.ReactNode;
  id?: string;
  className?: string;
}

function Title({
  level,
  size = 'medium',
  children,
  id,
  className,
}: TitleProps) {
  return (
    <StyledTitle size={size} as={`h${level}`} id={id} className={className}>
      {children}
    </StyledTitle>
  );
}

export default Title;
