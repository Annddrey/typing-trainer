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
          <StyledLi $isCurrentPage={AppRoute.PROFILE === location.pathname}>
            <NavLink to={AppRoute.PROFILE}>Обучение</NavLink>
          </StyledLi>
          <StyledLi $isCurrentPage={AppRoute.PROGRAM === location.pathname}>
            <NavLink to={AppRoute.PROGRAM}>Тренажоры</NavLink>
          </StyledLi>
          <StyledLi $isCurrentPage={AppRoute.TESTING === location.pathname}>
            <NavLink to={AppRoute.TESTING}>Тестирование</NavLink>
          </StyledLi>
        </StyledUl>
      </StyledNav>
    </>
  );
}

export default Nav;
