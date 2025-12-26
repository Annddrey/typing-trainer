import React from 'react';
import AchievementRings from '@/components/ui/achievement-rings/achievement-rings';
import DropdownList from '@/components/ui/dropdown-list/dropdown-list';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { theme } from '@/themes';

function Program() {
  return (
    <SectionWrapper>
      <DropdownList title={'Средний ряд'} height={60}>
        <DropdownList
          title="F"
          height={40}
          bgColor={theme.colors.secondaryHover}
        ></DropdownList>
      </DropdownList>
      <AchievementRings oneRing twoRing threeRing />
    </SectionWrapper>
  );
}

export default Program;
