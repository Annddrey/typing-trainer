import { VisuallyHiddenInput } from '@/components/styled';
import { CustomRadio, RadioWrapper, StyledRadio } from './styled';

interface RadioProps {
  label: string;
  name: string;
  value?: string;
  checked?: boolean;
  onChange: (_evt: React.ChangeEvent<HTMLInputElement>) => void;
}

function Radio({ label, name, value, checked, onChange }: RadioProps) {
  return (
    <StyledRadio>
      <RadioWrapper>
        <VisuallyHiddenInput
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
        />
        <CustomRadio />
      </RadioWrapper>
      {label}
    </StyledRadio>
  );
}

export default Radio;
