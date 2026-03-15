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
import { calculatingUnitProgress, countExercises } from './progress-helpers';
import { useUserContext } from '../user-context/user-context';
import { useAppSelector } from '@/components/app/hooks';
import {
  selectCurrentProgram,
  selectExerciseByIdMap,
} from '@/features/programs/program-selectors';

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
  loadUserProgress: () => void;
  totalProgramProgress: (_programId?: number | undefined) => number | undefined;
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
  const currentProgram = useAppSelector(selectCurrentProgram);
  const allExercisesMap = useAppSelector(selectExerciseByIdMap);
  const { user } = useUserContext();

  useEffect(() => {
    setProgress(typingProgress);
    setIsLoading(false);
  }, []);

  const loadUserProgress = useCallback(async () => {
    const response = await fetch('/api/users/progress', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    const progress: ProgramProgress[] = data.progress;
    setProgress(progress);
  }, []);

  const sendExerciseProgress = useCallback(
    async (
      progrmaId: number,
      exerciseId: number,
      progress: ExerciseProgress
    ) => {
      const body = {
        ...progress,
        programId: progrmaId,
        exerciseId: exerciseId,
      };
      const response = await fetch('/api/users/progress/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      console.log(response.status);
      if (!response.ok) console.warn('Error sending progress');
    },
    []
  );

  const currentProgramProgress = useMemo(() => {
    if (currentProgram)
      return progress.find((p) => p.programId === currentProgram.id);
  }, [currentProgram, progress]);

  const totalEInProgramm = useMemo(() => {
    if (!currentProgram) return;
    return countExercises(currentProgram);
  }, [currentProgram]);

  const totalProgramProgress = useCallback(
    (programId: number | undefined = undefined) => {
      const porgramId =
        programId !== undefined ? programId : currentProgram?.id;

      if (porgramId === undefined) return;

      const programProgress = progress.find((p) => p.programId === porgramId);
      if (programProgress === undefined) return;

      const allAchievement = Object.values(programProgress.exercises).flatMap(
        (exercise) => Object.values(exercise)
      );

      const numberAchievements = allAchievement.reduce((total, a) => {
        if (a) total++;
        return total;
      }, 0);

      if (totalEInProgramm === undefined) return;

      if (totalEInProgramm === 0) return 0;

      const result = (numberAchievements * 100) / (totalEInProgramm * 3);

      return Math.round(result);
    },
    [currentProgram, progress, totalEInProgramm]
  );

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

      const exerciseGoals = allExercisesMap.get(exerciseId)?.goals;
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

      if (user !== null)
        sendExerciseProgress(currentProgram.id, exerciseId, exerciseResults);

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
    [currentProgram, allExercisesMap, user, sendExerciseProgress]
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
        totalProgramProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export default ProgressProvider;
