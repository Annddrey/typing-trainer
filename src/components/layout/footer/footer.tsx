import Logo from '@/components/ui/logo/logo';
import SectionWrapper from '../section-wrapper/section-wrapper';
import { DefaultLink } from '@/components/styled';
import {
  FooterHeader,
  FooterInner,
  FooterNav,
  FooterNavItem,
  FooterNavList,
  FooterNavWrapper,
  StyledFooter,
} from './styled';
import { AppRoute } from '@/consts';

function Footer() {
  return (
    <StyledFooter>
      <SectionWrapper>
        <FooterInner>
          <Logo />

          <FooterNavWrapper>
            <FooterNav>
              <FooterHeader>О проекте</FooterHeader>

              <FooterNavList>
                <FooterNavItem>
                  <DefaultLink to={'#'}>Контакты</DefaultLink>
                </FooterNavItem>
                <FooterNavItem>
                  <DefaultLink to={'#'}>Разработчик</DefaultLink>
                </FooterNavItem>
                <FooterNavItem>
                  <DefaultLink to={'#'}>Новости</DefaultLink>
                </FooterNavItem>
              </FooterNavList>
            </FooterNav>

            <FooterNav>
              <FooterHeader>Следите за нами</FooterHeader>

              <FooterNavList>
                <FooterNavItem>
                  <DefaultLink to={'#'}>Telegram</DefaultLink>
                </FooterNavItem>
                <FooterNavItem>
                  <DefaultLink to={'#'}>VK</DefaultLink>
                </FooterNavItem>
                <FooterNavItem>
                  <DefaultLink to={'#'}>YouTube</DefaultLink>
                </FooterNavItem>
              </FooterNavList>
            </FooterNav>

            <FooterNav>
              <FooterHeader>Ресурсы</FooterHeader>

              <FooterNavList>
                <FooterNavItem>
                  <DefaultLink
                    to={AppRoute.PRIVACY_POLICY}
                    target="_blank"
                    rel="noopener nofollow"
                  >
                    Политика конфиденциальности
                  </DefaultLink>
                </FooterNavItem>
                <FooterNavItem>
                  <DefaultLink
                    to={AppRoute.USER_AGREEMENT}
                    target="_blank"
                    rel="noopener nofollow"
                  >
                    Пользовательское соглашение
                  </DefaultLink>
                </FooterNavItem>
                <FooterNavItem>
                  <DefaultLink to={'#'}>FAQ</DefaultLink>
                </FooterNavItem>
              </FooterNavList>
            </FooterNav>
          </FooterNavWrapper>
        </FooterInner>
      </SectionWrapper>
    </StyledFooter>
  );
}

export default Footer;
