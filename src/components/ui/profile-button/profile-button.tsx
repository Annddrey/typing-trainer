import React from 'react';
import ProfileImg from '@/assets/profile-button.svg';
import { ButtonWrapper } from './styled';

function ProfileButton() {
  return (
    <ButtonWrapper>
      <ProfileImg aria-hidden="true" focusable="false" />
    </ButtonWrapper>
  );
}

export default ProfileButton;
