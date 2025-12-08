import React from 'react';
import NavButton from '@/components/ui/nav-button/nav-button';
import {
  StyledNav,
  StyledUl,
  StyledLi,
  UserMenu,
  UserMenuItem,
  NavLink,
} from './styled';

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

        <UserMenu>
          <UserMenuItem>
            <NavLink>Вход</NavLink>
          </UserMenuItem>
        </UserMenu>
      </StyledNav>
    </>
  );
}

export default Nav;
