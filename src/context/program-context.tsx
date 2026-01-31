import TypingPrograms from '@/mocks/typing-program';
import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useState,
} from 'react';

interface ExercisePath {
  sectionIndex: number;
  subsectionIndex: number;
  exerciseIndex: number;
}

interface ProgramContextType {
  programs: TypingProgram[];
  currentProgram: TypingProgram | null;
  currentExercisePath: ExercisePath;
  getExercise: (_path: ExercisePath) => Exercise | undefined;
  loadPrograms: () => Promise<void>;
  setCurrentProgram: Dispatch<SetStateAction<TypingProgram | null>>;
  setCurrentExercisePath: Dispatch<SetStateAction<ExercisePath>>;
  nextExercise: () => ExercisePath | null;
  isLoading: boolean;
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
  const [currentExercisePath, setCurrentExercisePath] = useState<ExercisePath>({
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

  const nextExercise = useCallback(() => {
    const { sectionIndex, subsectionIndex, exerciseIndex } =
      currentExercisePath;

    if (!currentProgram) return null;

    const currentSections = currentProgram.sections;
    const currentSubsections = currentSections[sectionIndex].subsections;
    const currentExercises = currentSubsections[subsectionIndex].exercises;

    if (exerciseIndex + 1 < currentExercises.length) {
      const path = {
        ...currentExercisePath,
        exerciseIndex: exerciseIndex + 1,
      };
      setCurrentExercisePath(path);

      return path;
    } else if (subsectionIndex + 1 < currentSubsections.length) {
      const path = {
        ...currentExercisePath,
        subsectionIndex: subsectionIndex + 1,
        exerciseIndex: 0,
      };
      setCurrentExercisePath(path);
      return path;
    } else if (sectionIndex + 1 < currentSections.length) {
      const path = {
        sectionIndex: sectionIndex + 1,
        subsectionIndex: 0,
        exerciseIndex: 0,
      };
      setCurrentExercisePath(path);
      return path;
    } else {
      const path = {
        sectionIndex: 0,
        subsectionIndex: 0,
        exerciseIndex: 0,
      };
      setCurrentExercisePath(path);
      return path;
    }
  }, [currentExercisePath, currentProgram]);

  const getExercise = useCallback(
    (path: ExercisePath) =>
      currentProgram?.sections[path.sectionIndex].subsections[
        path.subsectionIndex
      ].exercises[path.exerciseIndex],
    [currentProgram]
  );

  return (
    <ProgramContext.Provider
      value={{
        programs,
        currentProgram,
        currentExercisePath,
        loadPrograms,
        setCurrentProgram,
        setCurrentExercisePath,
        getExercise,
        nextExercise,
        isLoading,
      }}
    >
      {children}
    </ProgramContext.Provider>
  );
}

export default ProgramProvider;
