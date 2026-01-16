import React from 'react';
import ButtonArrowImg from '@/assets/arrow-button.svg';
import { StyledButton, SpanForArrow } from './styled';
import { Link } from 'react-router-dom';

export type ButtonsTypes = 'primary' | 'secondary' | undefined;

interface BaseProps {
  isWithArrow?: boolean;
  children?: React.ReactNode;
  buttonStyle?: ButtonsTypes;
}

type ButtonProps<C extends React.ElementType = 'button'> = BaseProps & {
  as?: C;
  type?: C extends 'button' ? 'button' | 'reset' | 'submit' : never;
} & Omit<React.ComponentPropsWithRef<C>, keyof BaseProps>;

export function Button<C extends React.ElementType = 'button'>({
  isWithArrow = false,
  children,
  buttonStyle = undefined,
  as,
  ...props
}: ButtonProps<C> & (C extends typeof Link ? { to: string } : object)) {
  const Component = as || 'button';

  return (
    <StyledButton as={Component} $buttonStyle={buttonStyle} {...props}>
      {children}
      {isWithArrow ? (
        <SpanForArrow>
          <ButtonArrowImg />
        </SpanForArrow>
      ) : null}
    </StyledButton>
  );
}

export default Button;
