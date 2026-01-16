import React from 'react';
import { VisuallyHiddenText } from '@/components/styled';
import { StyledButton } from './styled';

interface SVGButtonProps {
  icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  ariaLabel: string;
  onClick?: () => void;
  disabled?: boolean;
}

function SVGButton({
  icon: Icon,
  ariaLabel,
  onClick,
  disabled,
}: SVGButtonProps) {
  return (
    <StyledButton onClick={onClick} disabled={disabled}>
      <Icon aria-hidden={true} focusable={false} />
      <VisuallyHiddenText>{ariaLabel}</VisuallyHiddenText>
    </StyledButton>
  );
}

export default SVGButton;
