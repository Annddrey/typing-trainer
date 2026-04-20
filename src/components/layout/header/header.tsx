import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import Logo from '@/components/ui/logo/logo';
import Nav from '@/components/layout/nav/nav';
import Button from '@/components/ui/button/button';
import { DefaultLink } from '@/components/styled';
import LoginImg from '@/assets/login.svg';
import { AppRoute } from '@/consts';
import {
  HeaderInner,
  HeaderMenuWrapper,
  LoginButtonImgWrapper,
  LogoWrapper,
  NavButtonWrapper,
  NavWrapper,
  StyledHeader,
  UserMenuItem,
  UserMenuList,
} from './styled';
import { useState } from 'react';
import NavButton from '@/components/ui/nav-button/nav-button';

function Header() {
  const [isOpenedMenu, setIsOpenedMenu] = useState(true);
  return (
    <StyledHeader>
      <SectionWrapper>
        <HeaderInner>
          <LogoWrapper>
            <Logo />
          </LogoWrapper>

          <NavButtonWrapper>
            <NavButton
              onClick={() => setIsOpenedMenu((prev) => !prev)}
              isClosed={!isOpenedMenu}
            />
          </NavButtonWrapper>

          <HeaderMenuWrapper $isOpened={isOpenedMenu}>
            <NavWrapper>
              <Nav />
            </NavWrapper>
            <UserMenuList>
              <UserMenuItem>
                {}
                <Button
                  as={DefaultLink}
                  to={AppRoute.REGISTRATION}
                  buttonStyle="primary"
                >
                  <LoginButtonImgWrapper>
                    <LoginImg />
                  </LoginButtonImgWrapper>
                  Вход
                </Button>
              </UserMenuItem>
            </UserMenuList>
          </HeaderMenuWrapper>
        </HeaderInner>
      </SectionWrapper>
    </StyledHeader>
  );
}

export default Header;
