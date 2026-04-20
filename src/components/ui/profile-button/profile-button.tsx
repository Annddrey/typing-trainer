import ProfileImg from '@/assets/default-avatar.svg';
import { StyledButton } from './styled';

function ProfileButton() {
  return (
    <StyledButton aria-label="Меню пользователя">
      <ProfileImg aria-hidden="true" focusable="false" />
    </StyledButton>
  );
}

export default ProfileButton;
