import React from 'react';
import DefaultAvatarImg from '@/assets/default-avatar.svg?url';
import { VisuallyHiddenInput } from '@/components/styled';
import { StyledImg, StyledLabel } from './styled';

interface AvatarProps {
  width?: number;
}

function Avatar({ width }: AvatarProps) {
  return (
    <StyledLabel $width={width}>
      <StyledImg src={DefaultAvatarImg} />
      <VisuallyHiddenInput type="file" disabled />
    </StyledLabel>
  );
}

export default Avatar;
