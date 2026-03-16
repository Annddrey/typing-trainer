import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import RingLoading from '@/components/ui/ring-loading/ring-loading';
import Select from '@/components/ui/select/select';
import { useProgramSelectOptions } from '@/utils/hooks';
import { useAppSelector } from '@/components/app/hooks';
import { selectCurrentProgram } from '@/features/programs/program-selectors';
import { selectProgramProgress } from '@/features/progress/progress-selectors';
import {
  RingWrapper,
  SectionInner,
  SelectWrapper,
  StyledPageTitle,
} from './styled';

function ProgramHeader() {
  const { layoutOptions, handleSelect, selectedIndex } =
    useProgramSelectOptions();

  const currentProgram = useAppSelector(selectCurrentProgram);
  const programProgress = useAppSelector((state) =>
    selectProgramProgress(state, currentProgram?.id)
  );

  return (
    <SectionWrapper>
      <SectionInner>
        <RingWrapper>
          <RingLoading progress={programProgress / 100}>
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
