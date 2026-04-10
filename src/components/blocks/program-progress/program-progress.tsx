import Card from '@/components/ui/card/card';
import { useAppSelector } from '@/components/app/hooks';
import { selectAllPrograms } from '@/features/programs/program-selectors';
import ProgressItem from './progress-item';
import { selectAllProgressData } from '@/features/progress/progress-selectors';
import {
  CardTitle,
  LayoutList,
  LayoutListItem,
  ProgramProgressCardInner,
} from './styled';

function ProgramProgress() {
  const allPrograms = useAppSelector(selectAllPrograms);
  const allProgress = useAppSelector(selectAllProgressData);

  return (
    <Card>
      <ProgramProgressCardInner>
        <CardTitle size="small" level={2}>
          Прогресс тренажеров
        </CardTitle>

        <LayoutList>
          {allPrograms &&
            allProgress.map((programProgress) => (
              <LayoutListItem key={programProgress.programId}>
                <ProgressItem
                  programId={programProgress.programId}
                  programs={allPrograms}
                />
              </LayoutListItem>
            ))}
        </LayoutList>
      </ProgramProgressCardInner>
    </Card>
  );
}

export default ProgramProgress;
