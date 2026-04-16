import React, { useState } from 'react';
import Logo from '@/components/ui/logo/logo';
import Nav from '@/components/layout/nav/nav';
import NavButton from '@/components/ui/nav-button/nav-button';
import LogInImg from '@/assets/log-in.svg';
import Button from '@/components/ui/button/button';
import {
  StyledHeader,
  HeaderWrapper,
  LogoWrapper,
  NavWrapper,
  UserMenu,
  UserMenuItem,
  HeaderInner,
  NavButtonWrapper,
  LinkImgWrapper,
} from './styled';
import { AppRoute } from '@/consts';
import { DefaultLink } from '@/components/styled';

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
              <Button
                as={DefaultLink}
                to={AppRoute.LOGIN}
                buttonStyle="secondary"
              >
                <LinkImgWrapper>
                  <LogInImg aria-hidden="true" focusable="false" />
                </LinkImgWrapper>
                Вход
              </Button>
            </UserMenuItem>
          </UserMenu>
        </HeaderInner>
      </HeaderWrapper>
    </StyledHeader>
  );
}

export default Header;
