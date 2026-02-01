import { useProgramContext } from './program-context';
import typingProgress from '@/mocks/typing-progress';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

interface ProgressContextType {
  progress: ProgramProgress[];
  isLoading: boolean;
  updateExerciseProgress: (
    _exerciseId: number,
    _mistakes: number,
    _speed: number
  ) => ExerciseProgress | undefined;
  getExerciseProgress: (_exerciseId: number) => ExerciseProgress | undefined;
  getSectionProgress: (_sectionId: number) => number | undefined;
  getSubsectionProgress: (
    _sectionId: number,
    _subsectionId: number
  ) => number | undefined;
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

  const getSectionProgress = useCallback(
    (sectionId: number): number | undefined => {
      if (!currentProgram) return;

      const section = currentProgram.sections.find(
        (section) => section.id === sectionId
      );

      if (!section) return 0;

      const programIndex = progress.findIndex(
        (p) => p.programId === currentProgram.id
      );

      if (programIndex === -1) return 0;

      const allSectionExercisesId = section.subsections.flatMap((sub) =>
        sub.exercises.map((e) => e.id)
      );

      const sectionProgress = Object.entries(
        progress[programIndex].exercises
      ).filter(([id]) => allSectionExercisesId.includes(Number(id)));

      const sumProgress = sectionProgress.reduce((total, [, progress]) => {
        if (progress.minMistakes) total++;
        if (progress.noMistakes) total++;
        if (progress.targetSpeed) total++;
        return total;
      }, 0);

      const result = (sumProgress * 100) / (allSectionExercisesId.length * 3);
      return Math.round(result) / 100;
    },
    [currentProgram, progress]
  );

  const getSubsectionProgress = useCallback(
    (sectionId: number, subsectionId: number) => {
      if (!currentProgram) return;

      const program = progress.find((p) => p.programId === currentProgram.id);
      if (!program) return 0;

      const subsection = currentProgram.sections
        .find((section) => section.id === sectionId)
        ?.subsections.find((sub) => sub.id === subsectionId);

      if (!subsection) return;

      const exercises = subsection.exercises.map((e) => e.id);

      const subsectionExercises = Object.entries(program.exercises).filter(
        ([id]) => exercises.includes(Number(id))
      );

      const sumProgress = subsectionExercises.reduce((total, [, progress]) => {
        if (progress.minMistakes) total++;
        if (progress.noMistakes) total++;
        if (progress.targetSpeed) total++;
        return total;
      }, 0);

      const result = (sumProgress * 100) / (exercises.length * 3);
      return Math.round(result) / 100;
    },
    [currentProgram, progress]
  );

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isLoading,
        updateExerciseProgress,
        getExerciseProgress,
        getSectionProgress,
        getSubsectionProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export default ProgressProvider;
