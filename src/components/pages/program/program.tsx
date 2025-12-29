import React from 'react';
import AchievementRings from '@/components/ui/achievement-rings/achievement-rings';
import DropdownList from '@/components/ui/dropdown-list/dropdown-list';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { theme } from '@/themes';
import TypingProgram from '@/components/blocks/typing-program/typing-program';
import typingProgram from '@/mocks/typing-program';

function Program() {
  return (
    <>
      <TypingProgram program={typingProgram} />
    </>
  );
}

export default Program;
