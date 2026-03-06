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
  HeaderInner,
  NavButtonWrapper,
  LinkImgWrapper,
} from './styled';
import Button from '@/components/ui/button/button';
import { useUserContext } from '@/context/user-context/user-context';
import ProfileButton from '@/components/ui/profile-button/profile-button';

interface HeaderProps {
  onClickLogin: () => void;
}

function Header({ onClickLogin }: HeaderProps) {
  const [stateMenu, setStateMenu] = useState(false);
  const { user } = useUserContext();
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
                type="button"
                buttonStyle="secondary"
                onClick={onClickLogin}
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
