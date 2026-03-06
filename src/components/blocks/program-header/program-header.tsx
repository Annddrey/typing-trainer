import React, { useMemo } from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import RingLoading from '@/components/ui/ring-loading/ring-loading';
import Select from '@/components/ui/select/select';
import { useProgramContext } from '@/context/program-context/program-context';
import {
  RingWrapper,
  SectionInner,
  SelectWrapper,
  StyledPageTitle,
} from './styled';
import { useProgressContext } from '@/context/progress-context/progress-context';

function ProgramHeader() {
  const { programs, currentProgram, setCurrentProgram } = useProgramContext();
  const { totalProgramProgress } = useProgressContext();

  const programProgress = useMemo(
    () => totalProgramProgress(),
    [totalProgramProgress]
  );

  const layoutOptions =
    programs.length > 0
      ? programs.map<SelectOption>((program) => ({
          label: program.name,
          value: program.id.toString(),
        }))
      : [];

  const selectedIndex = currentProgram
    ? programs.findIndex((program) => program.id === currentProgram.id)
    : -1;

  const handleSelect = (index: number) => {
    if (index >= 0 && programs.length) {
      setCurrentProgram(programs[index]);
    }
  };

  if (selectedIndex === -1 || layoutOptions.length === 0) {
    return null;
  }

  return (
    <SectionWrapper>
      <SectionInner>
        <RingWrapper>
          <RingLoading
            progress={programProgress !== undefined ? programProgress / 100 : 0}
          >
            <StyledPageTitle title={layoutOptions[selectedIndex].label}>
              {layoutOptions[selectedIndex].label}
            </StyledPageTitle>
          </RingLoading>
        </RingWrapper>

        <SelectWrapper>
          <Select
            name="Раcкладка"
            options={layoutOptions}
            onSelected={handleSelect}
            selectedOptionIndex={selectedIndex}
            height={40}
          />
        </SelectWrapper>
      </SectionInner>
    </SectionWrapper>
  );
}

export default ProgramHeader;
