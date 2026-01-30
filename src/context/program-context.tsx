import TypingPrograms from '@/mocks/typing-program';
import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useState,
} from 'react';

interface ProgramContextType {
  programs: TypingProgram[];
  currentProgram: TypingProgram | null;
  loadPrograms: () => Promise<void>;
  setCurrentProgram: Dispatch<SetStateAction<TypingProgram | null>>;
  setCurrentExercisePath: Dispatch<SetStateAction<CurrentExercisePath>>;
  getNextExercisePath: () => CurrentExercisePath | null;
  isLoading: boolean;
}

interface CurrentExercisePath {
  sectionIndex: number;
  subsectionIndex: number;
  exerciseIndex: number;
}

const ProgramContext = createContext<ProgramContextType | null>(null);

export const useProgramContext = () => {
  const context = useContext(ProgramContext);
  if (!context) {
    throw new Error('useProgramContext must be used within ProgramProvider');
  }
  return context;
};

function ProgramProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [programs, setPrograms] = useState<TypingProgram[]>([]);
  const [currentProgram, setCurrentProgram] = useState<TypingProgram | null>(
    null
  );
  const [currentExercisePath, setCurrentExercisePath] =
    useState<CurrentExercisePath>({
      sectionIndex: 0,
      subsectionIndex: 0,
      exerciseIndex: 0,
    });

  const loadPrograms = useCallback(async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setPrograms(TypingPrograms);
    setCurrentProgram(TypingPrograms[0] || null);
    setIsLoading(false);
  }, []);

  const getNextExercisePath = useCallback((): CurrentExercisePath | null => {
    const { sectionIndex, subsectionIndex, exerciseIndex } =
      currentExercisePath;

    if (!currentProgram) return null;

    const currentSections = currentProgram.sections;
    const currentSubsections = currentSections[sectionIndex].subsections;
    const currentExercises = currentSubsections[subsectionIndex].exercises;

    if (exerciseIndex + 1 < currentExercises.length) {
      return { ...currentExercisePath, exerciseIndex: exerciseIndex + 1 };
    } else if (subsectionIndex + 1 < currentSubsections.length) {
      return {
        ...currentExercisePath,
        subsectionIndex: subsectionIndex + 1,
        exerciseIndex: 0,
      };
    } else if (sectionIndex + 1 < currentSections.length) {
      return {
        sectionIndex: sectionIndex + 1,
        subsectionIndex: 0,
        exerciseIndex: 0,
      };
    } else {
      return { sectionIndex: 0, subsectionIndex: 0, exerciseIndex: 0 };
    }
  }, [currentExercisePath, currentProgram]);

  return (
    <ProgramContext.Provider
      value={{
        programs,
        currentProgram,
        loadPrograms,
        setCurrentProgram,
        setCurrentExercisePath,
        getNextExercisePath,
        isLoading,
      }}
    >
      {children}
    </ProgramContext.Provider>
  );
}

export default ProgramProvider;
