import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import {
  selectAllPrograms,
  selectCurrentProgram,
} from '@/features/programs/program-selectors';
import { selectProgram } from '@/features/programs/program-slice';

function useProgramSelectOptions() {
  const dispatch = useAppDispatch();
  const programs = useAppSelector(selectAllPrograms);
  const currentProgram = useAppSelector(selectCurrentProgram);

  const layoutOptions =
    programs.length > 0
      ? programs.map((program) => ({
          label: `${program.name} (${program.layoutName})`,
          value: program.id.toString(),
        }))
      : [];

  let selectedIndex: number | undefined = currentProgram
    ? layoutOptions.findIndex((option) => +option.value === currentProgram.id)
    : -1;

  const handleSelect = (index: number) => {
    if (index >= 0 && programs.length > 0) {
      dispatch(selectProgram(+layoutOptions[index].value));
    }
  };

  if (selectedIndex === -1) selectedIndex = undefined;

  return { layoutOptions, selectedIndex, handleSelect };
}

export default useProgramSelectOptions;
