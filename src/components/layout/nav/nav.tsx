import React from 'react';
import NavButton from '@/components/ui/nav-button/nav-button';
import { StyledNav, StyledUl, StyledLi, NavLink } from './styled';

function Nav() {
  return (
    <>
      <StyledNav>
        <NavButton />

        <StyledUl>
          <StyledLi>
            <NavLink>Обучение</NavLink>
          </StyledLi>
          <StyledLi>
            <NavLink>Тренажоры</NavLink>
          </StyledLi>
          <StyledLi>
            <NavLink>Тестирование</NavLink>
          </StyledLi>
        </StyledUl>
      </StyledNav>
    </>
  );
}

export default Nav;
