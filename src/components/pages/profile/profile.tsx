import React from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { VisuallyHiddenText } from '@/components/styled';
import ProfileHeader from '@/components/blocks/profile-header/profile-header';
import ProgramProgress from '@/components/blocks/program-progress/program-progress';
import {
  PageInner,
  PageHeaderWrapper,
  ProgramProgressWrapper,
  SkillsWrapper,
} from './styled';
import SkillTable from '@/components/blocks/skill-table/skill-table';

function Profile() {
  return (
    <SectionWrapper>
      <VisuallyHiddenText as="h1">Ваш профиль</VisuallyHiddenText>
      <PageInner>
        <PageHeaderWrapper>
          <ProfileHeader />
        </PageHeaderWrapper>

        <ProgramProgressWrapper>
          <ProgramProgress />
        </ProgramProgressWrapper>

        <SkillsWrapper>
          <SkillTable />
        </SkillsWrapper>
      </PageInner>
    </SectionWrapper>
  );
}

export default Profile;
