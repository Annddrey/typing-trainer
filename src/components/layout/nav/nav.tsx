import React from 'react';
import { StyledNav, StyledUl, StyledLi, NavLink } from './styled';
import { AppRoute } from '@/consts';

function Nav() {
  return (
    <>
      <StyledNav>
        <StyledUl>
          <StyledLi $isCurrentPage={true}>
            <NavLink to={'#'}>Обучение</NavLink>
          </StyledLi>
          <StyledLi>
            <NavLink to={AppRoute.PROGRAM}>Тренажоры</NavLink>
          </StyledLi>
          <StyledLi>
            <NavLink to={'#'}>Тестирование</NavLink>
          </StyledLi>
        </StyledUl>
      </StyledNav>
    </>
  );
}

export default Nav;
