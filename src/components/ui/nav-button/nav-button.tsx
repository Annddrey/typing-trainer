import React from 'react';
import { StyledNavButton } from './styled';
interface Props {
  onClick: () => void;
}
function NavButton({ onClick }: Props) {
  return <StyledNavButton onClick={onClick}>=</StyledNavButton>;
}

export default NavButton;
