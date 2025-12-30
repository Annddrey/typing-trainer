import React from 'react';
import TypingProgram from '@/components/blocks/typing-program/typing-program';
import typingProgram from '@/mocks/typing-program';
import ProgramHeader from '@/components/blocks/program-header/program-header';

function Program() {
  return (
    <>
      <ProgramHeader />
      <TypingProgram program={typingProgram} />
    </>
  );
}

export default Program;
