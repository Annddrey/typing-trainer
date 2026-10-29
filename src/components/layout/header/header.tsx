import React, { useEffect, useRef, useState } from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import Logo from '@/components/ui/logo/logo';
import Nav from '@/components/layout/nav/nav';
import Button from '@/components/ui/button/button';
import { DefaultLink } from '@/components/styled';
import LoginImg from '@/assets/login.svg';
import { AppRoute } from '@/consts';
import NavButton from '@/components/ui/nav-button/nav-button';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import ProfileButton from '@/components/ui/profile-button/profile-button';
import Dropdown, { MenuItem } from '@/components/ui/dropdown/dropdown';
import { logoutUser } from '@/features/user/user-slice';
import { useNavigate } from 'react-router-dom';
import {
  DropdownMenuItem,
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

function Header() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const profileButton = <ProfileButton isButton={false} />;
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);
  const headerMenuWrapperRef = useRef<null | HTMLDivElement>(null);
  const navButtonRef = useRef<null | HTMLButtonElement>(null);

  useEffect(() => {
    const handleClick = (evt: MouseEvent) => {
      const menu = headerMenuWrapperRef.current;
      const navButton = navButtonRef.current;
      if (!menu || !navButton) return;

      if (
        evt.target instanceof Node &&
        !menu.contains(evt.target) &&
        !navButton.contains(evt.target)
      ) {
        setIsOpenedMenu(false);
      }
    };

    document.addEventListener('pointerdown', handleClick);

    return () => {
      document.removeEventListener('pointerdown', handleClick);
    };
  }, []);

  const userMenu: MenuItem[] = [
    {
      children: <DropdownMenuItem>Профиль</DropdownMenuItem>,
      to: AppRoute.PROFILE,
    },
    {
      children: <DropdownMenuItem>Выйти</DropdownMenuItem>,
      onClick: () => {
        try {
          dispatch(logoutUser()).unwrap();
          navigate(AppRoute.PROGRAM, { replace: true });
        } catch {
          console.error('Logout error');
        }
      },
    },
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
              ref={navButtonRef}
              onClick={() => {
                setIsOpenedMenu((prev) => !prev);
              }}
              isOpen={isOpenedMenu}
              controlsId={'main-nav'}
            />
          </NavButtonWrapper>

          <HeaderMenuWrapper
            $isOpened={isOpenedMenu}
            ref={headerMenuWrapperRef}
            id={'main-nav'}
          >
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
                      <LoginImg aria-hidden="true" focusable="false" />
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
