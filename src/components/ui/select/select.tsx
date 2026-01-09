import React, { useState } from 'react';
import {
  OptionItem,
  OptionsList,
  SelectContainer,
  SelectTrigger,
} from './styled';

export type SelectOption = {
  value: string;
  label: string;
};

interface SelectProps {
  placeholder?: string;
  options: SelectOption[];
  selectedOptionIndex?: number;
  height: number;
  onSelected: (index: number) => void;
  disabled?: boolean;
}

function Select({
  placeholder = 'Select an item',
  options,
  selectedOptionIndex,
  height,
  onSelected,
  disabled = false,
}: SelectProps) {
  const [isOpen, setStateSelect] = useState(false);

  return (
    <SelectContainer $height={height}>
      <SelectTrigger
        type="button"
        $isOpen={isOpen}
        $height={height}
        disabled={disabled}
        onClick={() => setStateSelect(!isOpen)}
      >
        {options.length > 0 && selectedOptionIndex !== undefined
          ? options[selectedOptionIndex].label
          : placeholder}
      </SelectTrigger>

      <OptionsList $isOpen={isOpen} $height={height}>
        {options.length > 0
          ? options.map((option, i) => (
              <OptionItem
                key={option.value}
                $isSelected={
                  selectedOptionIndex !== undefined && selectedOptionIndex === i
                }
                $height={height}
                onClick={() => onSelected(i)}
              >
                {option.label}
              </OptionItem>
            ))
          : null}
      </OptionsList>
    </SelectContainer>
  );
}

export default Select;
