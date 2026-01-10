import React, { useEffect, useId, useRef, useState } from 'react';

import {
  DropdownButton,
  OptionItem,
  OptionsList,
  SelectContainer,
  SelectTrigger,
} from './styled';
import { useTheme } from 'styled-components';

export type SelectOption = {
  value: string;
  label: string;
};

interface SelectProps {
  name: string;
  options: SelectOption[];
  selectedOptionIndex?: number;
  height: number;
  onSelected: (index: number) => void;
  disabled?: boolean;
}

function Select({
  name,
  options,
  selectedOptionIndex,
  height,
  onSelected,
  disabled = false,
}: SelectProps) {
  const theme = useTheme();
  const [isOpen, setStateSelect] = useState(false);
  const [focusedOptionIndex, setFocusedOptionIndex] = useState(-1);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const selectId = useId();
  const listboxId = `${selectId}-listbox`;

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case ' ':
      case 'Enter':
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault(); // ⭐ Важно!
        if (!isOpen) {
          setStateSelect(true);
          const newIndex =
            selectedOptionIndex !== undefined ? selectedOptionIndex : 0;
          setFocusedOptionIndex(newIndex);
        }
        break;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          setStateSelect(false);
        }
        break;
      case 'Tab':
        if (isOpen) {
          setStateSelect(false);
        }
        break;
    }
  };

  const handleListboxKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedOptionIndex((prev) =>
          prev < options.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedOptionIndex((prev) =>
          prev > 0 ? prev - 1 : options.length - 1
        );
        break;
      case 'Home':
        e.preventDefault();
        setFocusedOptionIndex(0);
        break;
      case 'End':
        e.preventDefault();
        setFocusedOptionIndex(options.length - 1);
        break;
      case ' ':
      case 'Enter':
        e.preventDefault();
        if (focusedOptionIndex >= 0) {
          onSelected(focusedOptionIndex);
          setStateSelect(false);
          triggerRef.current?.focus();
        }
        break;
      case 'Escape':
        e.preventDefault();
        setStateSelect(false);
        triggerRef.current?.focus();
        break;
      case 'Tab':
        setStateSelect(false);
        break;
    }
  };

  useEffect(() => {
    if (isOpen && listboxRef.current) {
      setTimeout(() => {
        listboxRef.current?.focus();
      }, 0);

      const newIndex =
        selectedOptionIndex !== undefined ? selectedOptionIndex : 0;
      setFocusedOptionIndex(newIndex);
    } else {
      setFocusedOptionIndex(-1);
    }
  }, [isOpen, selectedOptionIndex]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isOpen &&
        listboxRef.current &&
        !listboxRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setStateSelect(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (triggerRef.current && isOpen && focusedOptionIndex >= 0) {
      triggerRef.current.setAttribute(
        'aria-activedescendant',
        `${listboxId}-option-${focusedOptionIndex}`
      );
    } else if (triggerRef.current) {
      triggerRef.current.removeAttribute('aria-activedescendant');
    }
  }, [focusedOptionIndex, isOpen, listboxId]);

  return (
    <SelectContainer $height={height}>
      <SelectTrigger
        onKeyDown={handleTriggerKeyDown}
        ref={triggerRef}
        type="button"
        $isOpen={isOpen}
        $height={height}
        disabled={disabled}
        onClick={() => setStateSelect(!isOpen)}
        aria-labelledby={`${selectId}-label`}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-activedescendant={
          isOpen && selectedOptionIndex !== undefined
            ? `${listboxId}-option-${selectedOptionIndex}`
            : undefined
        }
      >
        <span id={`${selectId}-label`}>{name}</span>

        <DropdownButton
          $isOpen={isOpen}
          $height={height}
          aria-hidden="true"
          focusable="false"
        />
      </SelectTrigger>

      <OptionsList
        ref={listboxRef}
        $isOpen={isOpen}
        $height={height}
        id={listboxId}
        role="listbox"
        aria-labelledby={`${selectId}-label`}
        tabIndex={-1}
        onKeyDown={handleListboxKeyDown}
      >
        {options.length > 0
          ? options.map((option, i) => (
              <OptionItem
                style={{
                  backgroundColor:
                    focusedOptionIndex === i
                      ? theme.colors.secondaryHover
                      : undefined,
                }}
                key={option.value}
                $isSelected={
                  selectedOptionIndex !== undefined && selectedOptionIndex === i
                }
                $height={height}
                onMouseEnter={() => setFocusedOptionIndex(i)}
                onClick={() => onSelected(i)}
                id={`${listboxId}-option-${i}`}
                role="option"
                tabIndex={-1}
                aria-selected={selectedOptionIndex === i}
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
