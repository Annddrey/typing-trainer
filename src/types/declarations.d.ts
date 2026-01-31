declare module '*.svg' {
  import React from 'react';
  const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}

declare module '*.svg?url' {
  const content: string;
  export default content;
}

type TypingProgram = {
  id: number;
  name: string;
  sections: ProgramSection[];
};

type ExerciseGoals = {
  minMistakes: number;
  targetSpeed: number;
};

type Exercise = {
  id: number;
  text: string;
  goals: ExerciseGoals;
};

type ProgramSection = {
  id: number;
  name: string;
  description: string;
  subsections: ProgramSubsection[];
};

type ProgramSubsection = {
  id: number;
  name: string;
  description: string;
  exercises: Exercise[];
};

interface ExerciseTextRef {
  triggerErrorAnimation: () => void;
}

interface TypingAchievements {
  numberTypos: number;
  noTypos: string;
  cpm: number;
}

interface KeyboardSettings {
  isFingerColoring: boolean;
  isShowCurrentKey: boolean;
  isShowKeyboard: boolean;
}

interface FocusOptions {
  preventScroll?: boolean;
  focusVisible?: boolean;
}
