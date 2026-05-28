import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { VisuallyHiddenText } from '@/components/styled';
import ProfileHeader from '@/components/blocks/profile-header/profile-header';
import ProgramProgress from '@/components/blocks/program-progress/program-progress';
import SkillTable from '@/components/blocks/skill-table/skill-table';
import { useAppSelector } from '@/components/app/hooks';
import {
  PageInner,
  PageHeaderWrapper,
  ProgramProgressWrapper,
  SkillsWrapper,
} from './styled';
import SEO from '@/components/SEO';
import { AppRoute } from '@/consts';

function Profile() {
  const user = useAppSelector((state) => state.user.user);

  return (
    <>
      <SEO
        title="Личный кабинет"
        description="Личный кабинет пользователя Flikky"
        canonicalUrl={AppRoute.PROFILE}
        robots="noindex, nofollow"
      />

      <SectionWrapper>
        <VisuallyHiddenText as="h1">Ваш профиль</VisuallyHiddenText>
        <PageInner>
          <PageHeaderWrapper>
            <ProfileHeader user={user} />
          </PageHeaderWrapper>

          <ProgramProgressWrapper>
            <ProgramProgress />
          </ProgramProgressWrapper>

          {user && (
            <SkillsWrapper>
              <SkillTable />
            </SkillsWrapper>
          )}
        </PageInner>
      </SectionWrapper>
    </>
  );
}

export default Profile;
