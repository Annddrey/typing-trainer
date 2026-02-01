import typingProgress from '@/mocks/typing-progress';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useProgramContext } from './program-context';

interface ProgressContextType {
  progress: ProgramProgress[];
  isLoading: boolean;
  updateExerciseProgress: (
    _exerciseId: number,
    _mistakes: number,
    _speed: number
  ) => ExerciseProgress | undefined;
  getExerciseProgress: (_exerciseId: number) => ExerciseProgress | undefined;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export const useProgressContext = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgressContext must be used within ProgressProvider');
  }
  return context;
};

function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState<ProgramProgress[]>([]);
  const { currentProgram, getExercise } = useProgramContext();

  useEffect(() => {
    const loadProgress = async () => {
      setIsLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 300));

      setProgress(typingProgress);
      setIsLoading(false);
    };
    loadProgress();
  }, []);

  const getExerciseProgress = useCallback(
    (exerciseId: number) => {
      if (!currentProgram) return;

      const initResults = {
        minMistakes: false,
        noMistakes: false,
        targetSpeed: false,
      };

      const progressIndex = progress.findIndex(
        (p) => p.programId === currentProgram.id
      );

      if (progressIndex === -1) return initResults;

      const exercise = progress[progressIndex].exercises[exerciseId];
      if (exercise) return exercise;

      return initResults;
    },
    [currentProgram, progress]
  );

  const updateExerciseProgress = useCallback(
    (
      exerciseId: number,
      mistakes: number,
      speed: number
    ): ExerciseProgress | undefined => {
      if (!currentProgram) return;

      const exerciseGoals = getExercise(exerciseId)?.goals;
      if (!exerciseGoals) return;

      const prevResults = getExerciseProgress(exerciseId);
      console.log(prevResults);
      if (!prevResults) return;

      const exerciseResults = {
        minMistakes: !prevResults.minMistakes
          ? mistakes <= exerciseGoals.minMistakes
          : true,
        noMistakes: !prevResults.noMistakes ? mistakes === 0 : true,
        targetSpeed: !prevResults.targetSpeed
          ? speed >= exerciseGoals.targetSpeed
          : true,
      };

      setProgress((prev) => {
        const programIndex = prev.findIndex(
          (p) => p.programId === currentProgram.id
        );

        if (programIndex === -1) {
          return [
            ...prev,
            {
              programId: currentProgram.id,
              exercises: {
                [exerciseId]: exerciseResults,
              },
            },
          ];
        }

        return prev.map((program, index) =>
          index === programIndex
            ? {
                ...program,
                exercises: {
                  ...program.exercises,
                  [exerciseId]: exerciseResults,
                },
              }
            : program
        );
      });

      return exerciseResults;
    },
    [currentProgram, getExercise, getExerciseProgress]
  );

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isLoading,
        updateExerciseProgress,
        getExerciseProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export default ProgressProvider;
