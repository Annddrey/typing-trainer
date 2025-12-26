import React, { useState } from 'react';
import Logo from '@/components/ui/logo/logo';
import Nav from '@/components/layout/nav/nav';
import NavButton from '@/components/ui/nav-button/nav-button';
import LogInImg from '@/assets/log-in.svg';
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
  LinkImgWrapper,
} from './styled';

function Header() {
  const [stateMenu, setStateMenu] = useState(false);
  return (
    <StyledHeader>
      <HeaderWrapper $isActive={stateMenu}>
        <HeaderInner>
          <LogoWrapper>
            <Logo />
          </LogoWrapper>

          <NavButtonWrapper>
            <NavButton
              onClick={() => setStateMenu(!stateMenu)}
              $isClosed={!stateMenu}
            />
          </NavButtonWrapper>

          <NavWrapper $isActive={stateMenu}>
            <Nav />
          </NavWrapper>

          <UserMenu $isActive={stateMenu}>
            <UserMenuItem>
              <UserMenuLink to={'#'}>
                <LinkImgWrapper>
                  <LogInImg />
                </LinkImgWrapper>
                Вход
              </UserMenuLink>
            </UserMenuItem>
          </UserMenu>
        </HeaderInner>
      </HeaderWrapper>
    </StyledHeader>
  );
}

export default Header;
