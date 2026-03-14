import { useProgramContext } from '@/context/program-context/program-context';

function useProgramSelectOptions() {
  const { programs, currentProgram, setCurrentProgram } = useProgramContext();

  const layoutOptions =
    programs.length > 0
      ? programs.map((program) => ({
          label: program.name,
          value: program.id.toString(),
        }))
      : [];

  let selectedIndex: number | undefined = currentProgram
    ? programs.findIndex((program) => program.id === currentProgram.id)
    : -1;

  const handleSelect = (index: number) => {
    if (index >= 0 && programs.length) {
      setCurrentProgram(programs[index]);
    }
  };

  if (selectedIndex === -1) selectedIndex = undefined;

  return { layoutOptions, selectedIndex, handleSelect };
}

export default useProgramSelectOptions;
