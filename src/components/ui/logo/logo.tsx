import LogoImg from '@/assets/logo.png';
import { AppRoute } from '@/consts';
import { StyledImg, StyledLink } from './styled';

function Logo() {
  return (
    <StyledLink to={AppRoute.MAIN}>
      <StyledImg
        src={LogoImg}
        width={61}
        height={20}
        alt={'Flikky — на главную'}
      />
    </StyledLink>
  );
}

export default Logo;
