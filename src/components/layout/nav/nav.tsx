import React from 'react';
import { AppRoute } from '@/consts';
import { StyledNav, StyledUl, StyledLi, NavLink } from './styled';
import { useLocation } from 'react-router-dom';

function Nav() {
  const location = useLocation();

  return (
    <>
      <StyledNav>
        <StyledUl>
          <StyledLi $isCurrentPage={AppRoute.MAIN === location.pathname}>
            <NavLink to={AppRoute.MAIN}>Обучение</NavLink>
          </StyledLi>
          <StyledLi $isCurrentPage={AppRoute.PROGRAM === location.pathname}>
            <NavLink to={AppRoute.PROGRAM}>Тренажоры</NavLink>
          </StyledLi>
          <StyledLi $isCurrentPage={AppRoute.PROFILE === location.pathname}>
            <NavLink to={AppRoute.PROFILE}>Тестирование</NavLink>
          </StyledLi>
        </StyledUl>
      </StyledNav>
    </>
  );
}

export default Nav;
