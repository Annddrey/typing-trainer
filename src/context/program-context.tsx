import TypingPrograms from '@/mocks/typing-program';
import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

interface ProgramContextType {
  programs: TypingProgram[];
  currentProgram: TypingProgram | null;
  getCurrentExercise: () => Exercise | undefined;
  getExercise: (_exercise: number) => Exercise | undefined;
  setCurrentProgram: Dispatch<SetStateAction<TypingProgram | null>>;
  setCurrentExerciseId: Dispatch<SetStateAction<number | null>>;
  nextExercise: () => number | undefined;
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
  const [currentExerciseId, setCurrentExerciseId] = useState<number | null>(
    null
  );

  useEffect(() => {
    const loadPrograms = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      setPrograms(TypingPrograms);
      setCurrentProgram(TypingPrograms[0] || null);
      setIsLoading(false);
    };

    loadPrograms();
  }, []);

  const getCurrentExercise = useCallback(() => {
    if (!currentExerciseId || currentExerciseId == null) return;

    let currentExercise;
    currentProgram?.sections.forEach((section) => {
      section.subsections.forEach((subsection) => {
        subsection.exercises.forEach((exercise) => {
          if (exercise.id === currentExerciseId) currentExercise = exercise;
        });
      });
    });

    return currentExercise;
  }, [currentExerciseId, currentProgram]);

  const nextExercise = useCallback(() => {
    if (!currentProgram) return;

    const allExercises = currentProgram.sections.flatMap((section) =>
      section.subsections.flatMap((subsection) => subsection.exercises)
    );

    const currentIndex = allExercises.findIndex(
      (exercise) => exercise.id === currentExerciseId
    );

    if (currentIndex === allExercises.length - 1) {
      setCurrentExerciseId(allExercises[0]?.id);
      return allExercises[0]?.id;
    }

    const nextId = allExercises[currentIndex + 1].id;
    setCurrentExerciseId(nextId);
    return nextId;
  }, [currentExerciseId, currentProgram]);

  const getExercise = useCallback(
    (exerciseId: number) => {
      if (!currentProgram) return;

      let currentExercise;
      currentProgram?.sections.forEach((section) => {
        section.subsections.forEach((subsection) => {
          subsection.exercises.forEach((exercise) => {
            if (exercise.id === exerciseId) currentExercise = exercise;
          });
        });
      });

      return currentExercise;
    },
    [currentProgram]
  );

  return (
    <ProgramContext.Provider
      value={{
        programs,
        currentProgram,
        setCurrentProgram,
        setCurrentExerciseId,
        getCurrentExercise,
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
