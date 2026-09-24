import LogoImg from '@/assets/logo.png';
import { AppRoute } from '@/consts';
import { StyledImg, StyledLink } from './styled';

function Logo() {
  return (
    <StyledLink to={AppRoute.MAIN}>
      <StyledImg src={LogoImg} />
    </StyledLink>
  );
}

export default Logo;
