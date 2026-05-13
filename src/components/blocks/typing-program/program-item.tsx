import { useAppSelector } from '@/components/app/hooks';
import { DefaultLink } from '@/components/styled';
import AchievementRings from '@/components/ui/achievement-rings/achievement-rings';
import { AppRoute } from '@/consts';
import { setCurrentExerciseId } from '@/features/programs/program-slice';
import { selectExerciseProgress } from '@/features/progress/progress-selectors';
import { useDispatch } from 'react-redux';

interface ProgramSectionProps {
  programId: number;
  exerciseId: number;
  number: number;
  name: string;
}

function ProgramItem({
  programId,
  exerciseId,
  number,
  name,
}: ProgramSectionProps) {
  const dispatch = useDispatch();
  const progress = useAppSelector((state) =>
    selectExerciseProgress(state, programId, exerciseId)
  );

  return (
    <DefaultLink
      to={AppRoute.EXERCISE}
      onClick={() => dispatch(setCurrentExerciseId(exerciseId))}
      aria-label={`Открыть упражнение ${number}, ${name}`}
    >
      <AchievementRings
        oneRing={progress.minMistakes}
        twoRing={progress.noMistakes}
        threeRing={progress.targetSpeed}
      />
    </DefaultLink>
  );
}

export default ProgramItem;
