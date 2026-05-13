import React, { useRef } from 'react';
import Card from '@/components/ui/card/card';
import settingsImg from '@/assets/settings.svg';
import SVGButton from '@/components/ui/svg-button/svg-button';
import Avatar from '@/components/ui/avatar/avatar';
import Popup from '@/components/ui/popup/popup';
import ProfileEditor from '../profile-editor/profile-editor';
import { usePopupController } from '@/utils/hooks';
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
  const profileEditorPopupRef = useRef(null);
  const [isProfileEditorPopup, setIsProfileEditorPopup] = usePopupController({
    popup: profileEditorPopupRef.current,
  });
  return (
    <>
      <Card as="header">
        <PageHeaderCardInner>
          {user && (
            <ProfileButtonWrapper>
              <SVGButton
                onClick={() => setIsProfileEditorPopup(true)}
                icon={settingsImg}
                ariaLabel="Редактировать профиль"
              />
            </ProfileButtonWrapper>
          )}

          <AvatarWrapper>
            <Avatar />
          </AvatarWrapper>

          <UserNameWrapper>
            <CardTitle size="small" level={2}>
              {user ? user.username : 'Unauthorized'}
            </CardTitle>
          </UserNameWrapper>

          {user && <UserEmail>{user.email}</UserEmail>}
        </PageHeaderCardInner>
      </Card>

      {user && (
        <Popup isActive={isProfileEditorPopup} ref={profileEditorPopupRef}>
          <ProfileEditor
            isOpen={isProfileEditorPopup}
            onUpdateUsername={() => setIsProfileEditorPopup(false)}
            onDeleteAccoutn={() => setIsProfileEditorPopup(false)}
          />
        </Popup>
      )}
    </>
  );
}

export default ProfileHeader;
