import { useProgramContext } from '@/context/program-context/program-context';
import typingProgress from '@/mocks/typing-progress';
import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { calculatingUnitProgress } from './progress-helpers';

interface ProgressContextType {
  progress: ProgramProgress[];
  isLoading: boolean;
  setProgress: Dispatch<SetStateAction<ProgramProgress[]>>;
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
  loadUserProgress: (_userId: number) => void;
}

const INIT_PROGRESS = {
  minMistakes: false,
  noMistakes: false,
  targetSpeed: false,
};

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
  const progressRef = useRef<ProgramProgress[]>(progress);
  progressRef.current = progress;
  const { currentProgram, getExercise } = useProgramContext();

  useEffect(() => {
    setProgress(typingProgress);
    setIsLoading(false);
  }, []);

  const loadUserProgress = useCallback(async (userId: number) => {
    const url = `http://localhost:8080/api/users/${userId}/progress`;
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const progress: ProgramProgress[] = data.progress;
    setProgress(progress);
  }, []);

  const currentProgramProgress = useMemo(() => {
    if (currentProgram)
      return progress.find((p) => p.programId === currentProgram.id);
  }, [currentProgram, progress]);

  const getExerciseProgress = useCallback(
    (exerciseId: number) => {
      if (!currentProgram) return;

      const exercise = currentProgramProgress?.exercises[exerciseId];
      if (exercise) return exercise;

      return INIT_PROGRESS;
    },
    [currentProgram, currentProgramProgress]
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

      const programProgress = progressRef.current.find(
        (p) => p.programId === currentProgram.id
      );
      const prevResults =
        programProgress?.exercises[exerciseId] ?? INIT_PROGRESS;

      const exerciseResults = {
        minMistakes:
          prevResults.minMistakes || mistakes <= exerciseGoals.minMistakes,
        noMistakes: prevResults.noMistakes || mistakes === 0,
        targetSpeed:
          prevResults.targetSpeed || speed >= exerciseGoals.targetSpeed,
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
    [currentProgram, getExercise]
  );

  const getSectionProgress = useCallback(
    (sectionId: number): number | undefined => {
      if (!currentProgram) return;

      const section = currentProgram.sections.find(
        (section) => section.id === sectionId
      );

      if (!section) return;

      const idExercises = new Set(
        section.subsections.flatMap((sub) => sub.exercises.map((e) => e.id))
      );

      if (!currentProgramProgress) return 0;
      return calculatingUnitProgress(idExercises, currentProgramProgress);
    },
    [currentProgram, currentProgramProgress]
  );

  const getSubsectionProgress = useCallback(
    (sectionId: number, subsectionId: number) => {
      if (!currentProgram) return;

      const subsection = currentProgram.sections
        .find((section) => section.id === sectionId)
        ?.subsections.find((sub) => sub.id === subsectionId);

      if (!subsection) return;

      const idExercises = new Set(subsection.exercises.map((e) => e.id));

      if (!currentProgramProgress) return 0;
      return calculatingUnitProgress(idExercises, currentProgramProgress);
    },
    [currentProgram, currentProgramProgress]
  );

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isLoading,
        setProgress,
        updateExerciseProgress,
        getExerciseProgress,
        getSectionProgress,
        getSubsectionProgress,
        loadUserProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export default ProgressProvider;
