import Logo from '@/components/ui/logo/logo';
import SectionWrapper from '../section-wrapper/section-wrapper';
import BoostySvg from '@/assets/boosty.svg';
import { DefaultLink, VisuallyHiddenText } from '@/components/styled';
import {
  FooterHeader,
  FooterInner,
  FooterNav,
  FooterNavItem,
  FooterNavList,
  FooterNavWrapper,
  StyledFooter,
  StyledLink,
  StyledA,
  StyledSvgA,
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
              <FooterHeader>Поддержите нас</FooterHeader>

              <FooterNavList>
                <FooterNavItem>
                  <StyledSvgA
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    <VisuallyHiddenText>Boosty</VisuallyHiddenText>
                    <BoostySvg aria-hidden="true" focusable="false" />
                  </StyledSvgA>
                </FooterNavItem>
              </FooterNavList>
            </FooterNav>

            <FooterNav>
              <FooterHeader>Контакты</FooterHeader>

              <FooterNavList>
                <FooterNavItem>
                  <StyledA href="mailto:support@flikky.ru">
                    support@flikky.ru
                  </StyledA>
                </FooterNavItem>
              </FooterNavList>
            </FooterNav>

            <FooterNav>
              <FooterHeader>Правовая информация</FooterHeader>

              <FooterNavList>
                <FooterNavItem>
                  <StyledLink
                    to={AppRoute.PRIVACY_POLICY}
                    target="_blank"
                    rel="noopener nofollow"
                  >
                    Политика конфиденциальности
                  </StyledLink>
                </FooterNavItem>
                <FooterNavItem>
                  <StyledLink
                    to={AppRoute.USER_AGREEMENT}
                    target="_blank"
                    rel="noopener nofollow"
                  >
                    Пользовательское соглашение
                  </StyledLink>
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
