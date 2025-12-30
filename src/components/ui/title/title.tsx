import React from 'react';
import { StyledTitle } from './styled';
import { theme } from '@/themes';

export type HeadingTag = 1 | 2 | 3 | 4 | 5 | 6;

export type TitleSize = keyof typeof theme.typography.titleSizes;

interface TitleProps {
  level: HeadingTag;
  size?: TitleSize;
  children: React.ReactNode;
}

function Title({ level, size = 'medium', children }: TitleProps) {
  return (
    <StyledTitle size={size} as={`h${level}`}>
      {children}
    </StyledTitle>
  );
}

export default Title;
