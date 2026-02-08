import TypingPrograms from '@/mocks/typing-program';
import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  buildExerciseById,
  getAllExercises,
  getNextExerciseId,
} from './program-helpers';

interface ProgramContextType {
  programs: TypingProgram[];
  currentProgram: TypingProgram | null;
  exerciseById: Map<number, Exercise>;
  allExercises: Exercise[];
  getCurrentExercise: () => Exercise | undefined;
  getExercise: (_exerciseId: number) => Exercise | undefined;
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
    let isActive = true;
    const loadPrograms = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (!isActive) return;

      setPrograms(TypingPrograms);
      setCurrentProgram(TypingPrograms[0] || null);
      setIsLoading(false);
    };

    loadPrograms();

    return () => {
      isActive = false;
    };
  }, []);

  const allExercises = useMemo(
    () => getAllExercises(currentProgram),
    [currentProgram]
  );

  const exerciseById = useMemo(
    () => buildExerciseById(allExercises),
    [allExercises]
  );

  const getCurrentExercise = useCallback(() => {
    if (currentExerciseId == null) return;

    return exerciseById.get(currentExerciseId);
  }, [currentExerciseId, exerciseById]);

  const nextExercise = useCallback(() => {
    if (!currentProgram) return;

    const nextId = getNextExerciseId(allExercises, currentExerciseId);
    setCurrentExerciseId(nextId);
    return nextId ?? undefined;
  }, [allExercises, currentExerciseId, currentProgram]);

  const getExercise = useCallback(
    (exerciseId: number) => {
      return exerciseById.get(exerciseId);
    },
    [exerciseById]
  );

  return (
    <ProgramContext.Provider
      value={{
        programs,
        currentProgram,
        allExercises,
        exerciseById,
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
