import React from 'react';
import { StyledNavButton } from './styled';

interface Props {
  onClick: () => void;
  $isClosed?: boolean;
}

function NavButton({ onClick, $isClosed = true }: Props) {
  return <StyledNavButton onClick={onClick} $isClosed={$isClosed} />;
}

export default NavButton;
