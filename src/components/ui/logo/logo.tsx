import React from 'react';
import { StyledLink } from './styled';
import { AppRoute } from '@/consts';

function Logo() {
  return <StyledLink to={AppRoute.MAIN}>Лого</StyledLink>;
}

export default Logo;
