import React from 'react';
import Card from '@/components/ui/card/card';
import settingsImg from '@/assets/settings.svg';
import SVGButton from '@/components/ui/svg-button/svg-button';
import {
  AvatarWrapper,
  CardTitle,
  PageHeaderCardInner,
  ProfileButtonWrapper,
  UserEmail,
  UserNameWrapper,
} from './styled';
import Avatar from '@/components/ui/avatar/avatar';
import { useAppSelector } from '@/components/app/hooks';
import { selectUser } from '@/features/user/user-selectors';

function ProfileHeader() {
  const user = useAppSelector(selectUser);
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
