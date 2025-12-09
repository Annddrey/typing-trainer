import React, { useState } from 'react';
import Logo from '@/components/ui/logo/logo';
import Nav from '@/components/layout/nav/nav';
import NavButton from '@/components/ui/nav-button/nav-button';
import {
  StyledHeader,
  HeaderWrapper,
  LogoWrapper,
  NavWrapper,
  UserMenu,
  UserMenuItem,
  UserMenuLink,
  HeaderInner,
  NavButtonWrapper,
} from './styled';

function Header() {
  const [state, setState] = useState(false);
  return (
    <StyledHeader>
      <HeaderWrapper>
        <HeaderInner>
          <LogoWrapper>
            <Logo />
          </LogoWrapper>

          <NavButtonWrapper>
            <NavButton
              onClick={() => {
                setState(!state);
                console.log(state);
              }}
            />
          </NavButtonWrapper>

          <NavWrapper $isActive={state}>
            <Nav />
          </NavWrapper>

          <UserMenu $isActive={state}>
            <UserMenuItem>
              <UserMenuLink>Вход</UserMenuLink>
            </UserMenuItem>
          </UserMenu>
        </HeaderInner>
      </HeaderWrapper>
    </StyledHeader>
  );
}

export default Header;
