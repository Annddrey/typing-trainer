import React from 'react';
import {
  CheckboxWrapper,
  CustomCheckbox,
  StyeldCheckbox,
  TextWrapper,
} from './styled';
import { VisuallyHiddenInput } from '@/components/styled';

interface CheckboxProps {
  label: string;
  name: string;
  value?: string;
  checked?: boolean;
  onChange: (_evt: React.ChangeEvent<HTMLInputElement>) => void;
}

function Checkbox({
  label,
  name,
  value,
  checked = false,
  onChange,
}: CheckboxProps) {
  return (
    <StyeldCheckbox>
      <CheckboxWrapper>
        <VisuallyHiddenInput
          type="checkbox"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
        />
        <CustomCheckbox />
      </CheckboxWrapper>

      <TextWrapper>{label}</TextWrapper>
    </StyeldCheckbox>
  );
}

export default Checkbox;
