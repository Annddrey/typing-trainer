import React, { useState } from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import RingLoading from '@/components/ui/ring-loading/ring-loading';
import {
  RingWrapper,
  SectionInner,
  SelectWrapper,
  StyledPageTitle,
} from './styled';
import Select, { SelectOption } from '@/components/ui/select/select';

const languages: SelectOption[] = [
  {
    label: 'Английская раскладка',
    value: 'en',
  },
  {
    label: 'Русская раскладка',
    value: 'ru',
  },
  {
    label: 'br',
    value: 'br',
  },
  {
    label: 'pg',
    value: 'pg',
  },
];

function ProgramHeader() {
  const [selected, setSelected] = useState(1);

  return (
    <SectionWrapper>
      <SectionInner>
        <RingWrapper>
          <RingLoading progress={0.6}>
            <StyledPageTitle title={languages[selected].label}>
              {languages[selected].label}
            </StyledPageTitle>
          </RingLoading>
        </RingWrapper>

        <SelectWrapper>
          <Select
            name="Раcкладка"
            options={languages}
            onSelected={setSelected}
            selectedOptionIndex={selected}
            height={40}
          />
        </SelectWrapper>
      </SectionInner>
    </SectionWrapper>
  );
}

export default ProgramHeader;
