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
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import ProfileButton from '@/components/ui/profile-button/profile-button';
import Dropdown from '@/components/ui/dropdown/dropdown';
import { logoutUser } from '@/features/user/user-slice';

function Header() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);
  const profileButton = <ProfileButton />;

  const userMenu = [
    <DefaultLink key={'profile'} to={AppRoute.PROFILE}>
      Профиль
    </DefaultLink>,
    <Button
      key={'logout'}
      buttonStyle="primary"
      onClick={() => dispatch(logoutUser())}
    >
      Выйти
    </Button>,
  ];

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
                {user === null ? (
                  <Button
                    as={DefaultLink}
                    to={AppRoute.LOGIN}
                    buttonStyle="primary"
                  >
                    <LoginButtonImgWrapper>
                      <LoginImg />
                    </LoginButtonImgWrapper>
                    Вход
                  </Button>
                ) : (
                  <Dropdown trigger={profileButton} menuItems={userMenu} />
                )}
              </UserMenuItem>
            </UserMenuList>
          </HeaderMenuWrapper>
        </HeaderInner>
      </SectionWrapper>
    </StyledHeader>
  );
}

export default Header;
