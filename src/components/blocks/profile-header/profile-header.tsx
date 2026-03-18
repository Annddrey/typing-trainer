import React from 'react';
import Card from '@/components/ui/card/card';
import settingsImg from '@/assets/settings.svg';
import SVGButton from '@/components/ui/svg-button/svg-button';
import Avatar from '@/components/ui/avatar/avatar';
import {
  AvatarWrapper,
  CardTitle,
  PageHeaderCardInner,
  ProfileButtonWrapper,
  UserEmail,
  UserNameWrapper,
} from './styled';

interface ProfileHeaderProps {
  user: User | null;
}

function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    user && (
      <Card as="header">
        <PageHeaderCardInner>
          <ProfileButtonWrapper>
            <SVGButton icon={settingsImg} ariaLabel="Редактировать профиль" />
          </ProfileButtonWrapper>

          <AvatarWrapper>
            <Avatar />
          </AvatarWrapper>

          <UserNameWrapper>
            <CardTitle size="small" level={2}>
              {user.username}
            </CardTitle>
          </UserNameWrapper>

          <UserEmail>{user.email}</UserEmail>
        </PageHeaderCardInner>
      </Card>
    )
  );
}

export default ProfileHeader;
