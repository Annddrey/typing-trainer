import React from 'react';
import { AppRoute } from '@/consts';
import { StyledLink } from './styled';

function Logo() {
  return <StyledLink to={AppRoute.MAIN}>Лого</StyledLink>;
}

export default Logo;
