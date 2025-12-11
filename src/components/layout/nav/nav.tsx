import React from 'react';
import { StyledNav, StyledUl, StyledLi, NavLink } from './styled';

interface Props {
  $isCurrentPage?: boolean;
}

function Nav() {
  return (
    <>
      <StyledNav>
        <StyledUl>
          <StyledLi $isCurrentPage={true}>
            <NavLink to={'#'}>Обучение</NavLink>
          </StyledLi>
          <StyledLi>
            <NavLink to={'#'}>Тренажоры</NavLink>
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
