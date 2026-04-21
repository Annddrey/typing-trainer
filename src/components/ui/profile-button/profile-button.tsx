import ProfileImg from '@/assets/default-avatar.svg';
import { StyledButton } from './styled';

interface ProfileButtonProps {
  isButton: boolean;
}

function ProfileButton({ isButton = true }: ProfileButtonProps) {
  return (
    <StyledButton
      as={isButton ? 'button' : 'div'}
      aria-label="Меню пользователя"
    >
      <ProfileImg aria-hidden="true" focusable="false" />
    </StyledButton>
  );
}

export default ProfileButton;
