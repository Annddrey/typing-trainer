import React from 'react';
import { ErrorText, Input, Label, LabelText } from './styled';

interface InputFieldProps {
  name?: string;
  value: string;
  labelText?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  errorText?: string;
  fontSize?: number;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  height?: number;
  autocomplete?: React.HTMLInputAutoCompleteAttribute;
  min?: number;
  max?: number;
  inputmode?:
    | 'search'
    | 'text'
    | 'email'
    | 'tel'
    | 'url'
    | 'none'
    | 'numeric'
    | 'decimal'
    | undefined;
  pattern?: string;
  disabled?: boolean;
}

function InputField({
  name,
  value,
  labelText,
  type,
  placeholder,
  required = false,
  errorText,
  onChange,
  onBlur,
  height = 32,
  autocomplete,
  min,
  max,
  inputmode,
  pattern,
  disabled,
}: InputFieldProps) {
  return (
    <Label>
      <LabelText>{labelText}</LabelText>
      <Input
        name={name}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
        type={type}
        required={required}
        placeholder={placeholder}
        $height={height}
        autoComplete={autocomplete}
        min={type === 'number' ? min : undefined}
        max={type === 'number' ? max : undefined}
        inputMode={inputmode}
        pattern={pattern}
        disabled={disabled}
      />
      {errorText && <ErrorText>{errorText}</ErrorText>}
    </Label>
  );
}

export default InputField;
