declare module '*.svg' {
  import React from 'react';
  const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}

declare module '*.svg?url' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  const src: string;
  export default src;
}

type KeyboardKey = {
  label: React.ReactNode;
  finger: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | -1;
  flex: 0 | 1;
};

type KeyboardLayout = KeyboardKey[][];

type KeyboardLayouts = {
  qwerty: KeyboardLayout;
  йцукен: KeyboardLayout;
};

type TypingProgram = {
  id: number;
  name: string;
  layoutName: keyof KeyboardLayouts;
  language: string;
  sections: ProgramSection[];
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

type ExerciseGoals = {
  minMistakes: number;
  targetSpeed: number;
};

type Exercise = {
  id: number;
  text: string;
  goals: ExerciseGoals;
};

type TypingTextRef = {
  triggerErrorAnimation: () => void;
};

type TypingAchievements = {
  numberTypos: number;
  noTypos: string;
  cpm: number;
};

type KeyboardSettings = {
  isFingerColoring: boolean;
  isShowCurrentKey: boolean;
  isShowKeyboard: boolean;
};

type FocusOptions = {
  preventScroll?: boolean;
  focusVisible?: boolean;
};

type ExerciseResault = {
  mistakes: number;
  speed: number;
};

type ExerciseProgress = {
  minMistakes: boolean;
  noMistakes: boolean;
  targetSpeed: boolean;
};

type ProgramProgress = {
  programId: number;
  exercises: {
    [exerciseId: number]: ExerciseProgress;
  };
};

type User = {
  id: number;
  username: string;
  email: string;
  createdAt: string;
};

type SelectOption = {
  value: string;
  label: string;
};

type TextIds = {
  [id: number]: number; // Timestamp;
};

type TestText = {
  id: number;
  text: string;
};

type TestResultResponse = {
  id: number;
  layoutId: number;
  accuracy: number;
  cpm: number;
  createdAt: string;
};

type ForgotPasswordRequest = {
  email: string;
};

type ResetPasswordRequest = {
  email: string;
  code: string;
  newPassword: string;
};

type TestResult = Omit<TestResultResponse, 'id' | 'createdAt'>;

type ProgressMergeStrategy = 'USE_LOCAL' | 'USE_REMOTE';

type ProgressResolveRequest = {
  strategy: ProgressMergeStrategy;
  localProgress?: {
    progress: ProgramProgress[];
  };
};

type RegisterResultType = 'REGISTERED' | 'RESTORED';

type ConfirmationResponse = {
  user: User;
  resultType: RegisterResultType;
  hasRemoteProgress: boolean;
};

type TypingResult = ExerciseResault & {
  accuracy: number;
};

type RenderResult = {
  html: string;
  styles: string;
};

type DropdownStates = Record<string, boolean>;

type RegistrationVerificationRequest = {
  username: string;
  email: string;
  password: string;
  userAgreementAccepted: boolean;
  userAgreementVersion: string;
  personalDataConsentAccepted: boolean;
  personalDataConsentVersion: string;
};
