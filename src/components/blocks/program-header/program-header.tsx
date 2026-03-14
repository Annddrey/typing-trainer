import React, { useMemo } from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import RingLoading from '@/components/ui/ring-loading/ring-loading';
import Select from '@/components/ui/select/select';
import { useProgressContext } from '@/context/progress-context/progress-context';
import { useProgramSelectOptions } from '@/utils/hooks';
import {
  RingWrapper,
  SectionInner,
  SelectWrapper,
  StyledPageTitle,
} from './styled';

function ProgramHeader() {
  const { layoutOptions, handleSelect, selectedIndex } =
    useProgramSelectOptions();
  const { totalProgramProgress } = useProgressContext();

  const programProgress = useMemo(
    () => totalProgramProgress(),
    [totalProgramProgress]
  );

  return (
    <SectionWrapper>
      <SectionInner>
        <RingWrapper>
          <RingLoading
            progress={programProgress !== undefined ? programProgress / 100 : 0}
          >
            <StyledPageTitle
              title={
                selectedIndex !== undefined
                  ? layoutOptions[selectedIndex].label
                  : ''
              }
            >
              {selectedIndex !== undefined
                ? layoutOptions[selectedIndex].label
                : ''}
            </StyledPageTitle>
          </RingLoading>
        </RingWrapper>

        <SelectWrapper>
          <Select
            name="Раcкладка"
            options={layoutOptions}
            onSelected={handleSelect}
            selectedOptionIndex={selectedIndex}
          />
        </SelectWrapper>
      </SectionInner>
    </SectionWrapper>
  );
}

export default ProgramHeader;
