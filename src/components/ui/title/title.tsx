import React from 'react';
import { StyledTitle } from './styled';
import type { DefaultTheme } from 'styled-components';

export type HeadingTag = 1 | 2 | 3 | 4 | 5 | 6;
export type TitleSize = keyof DefaultTheme['typography']['titleSizes'];

interface TitleProps {
  level: HeadingTag;
  size?: TitleSize;
  children: React.ReactNode;
  id?: string;
}

function Title({ level, size = 'medium', children, id }: TitleProps) {
  return (
    <StyledTitle size={size} as={`h${level}`} id={id}>
      {children}
    </StyledTitle>
  );
}

export default Title;
