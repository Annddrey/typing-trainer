import React from 'react';
import Logo from '@/components/ui/logo/logo';
import Nav from '@/components/layout/nav/nav';
import {
  StyledHeader,
  HeaderWrapper,
  LogoWrapper,
  NavWrapper,
  UserMenu,
  UserMenuItem,
  UserMenuLink,
} from './styled';
import SectionWrapper from '../section-wrapper/section-wrapper';

function Header() {
  return (
    <StyledHeader>
      <SectionWrapper>
        <HeaderWrapper>
          <LogoWrapper>
            <Logo />
          </LogoWrapper>
          <NavWrapper>
            <Nav />
          </NavWrapper>

          <UserMenu>
            <UserMenuItem>
              <UserMenuLink>Вход</UserMenuLink>
            </UserMenuItem>
          </UserMenu>
        </HeaderWrapper>
      </SectionWrapper>
    </StyledHeader>
  );
}

export default Header;
