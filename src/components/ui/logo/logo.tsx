import React from 'react';
import { AppRoute } from '@/consts';
import { StyledLink } from './styled';

function Logo() {
  return <StyledLink to={AppRoute.MAIN}>Flikky</StyledLink>;
}

export default Logo;
