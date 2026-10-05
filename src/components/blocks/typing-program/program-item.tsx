import type { MouseEvent } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { DefaultLink } from '@/components/styled';
import AchievementRings from '@/components/ui/achievement-rings/achievement-rings';
import { AppRoute } from '@/consts';

import {
  selectProgram,
  setCurrentExerciseId,
} from '@/features/programs/program-slice';
import { selectExerciseProgress } from '@/features/progress/progress-selectors';

import { legalApi } from '@/features/legal/legal-api';
import { openLegalAcceptancePopup } from '@/features/legal/legal-slice';

interface ProgramItemProps {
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
}: ProgramItemProps) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);

  const progress = useAppSelector((state) =>
    selectExerciseProgress(state, programId, exerciseId)
  );

  const {
    data: legalStatus,
    isSuccess,
    isFetching,
    isError,
  } = legalApi.endpoints.getLegalStatus.useQueryState(undefined, {
    skip: !user,
  });

  const statusReady = isSuccess && !isFetching && !isError;

  const acceptanceRequired =
    Boolean(user) && statusReady && legalStatus?.acceptanceRequired;

  const canOpenExercise =
    !user || (statusReady && !legalStatus?.acceptanceRequired);

  const isDisabled = !canOpenExercise && !acceptanceRequired;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (canOpenExercise) {
      dispatch(selectProgram(programId));
      dispatch(setCurrentExerciseId(exerciseId));
      return;
    }

    event.preventDefault();

    if (acceptanceRequired) {
      dispatch(
        openLegalAcceptancePopup({
          programId,
          exerciseId,
        })
      );
    }
  }

  return (
    <DefaultLink
      to={AppRoute.EXERCISE}
      onClick={handleClick}
      aria-disabled={isDisabled || undefined}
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
