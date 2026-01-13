import React from 'react';
import { Key, KeyList, KeyListItem, KeyRowsList } from './styled';
import KeyboardLayouts, { KeyboardLayoutsType } from './keyboardLayouts';
import { Li } from '@/components/styled';

interface KeyboardProps {
  layout: keyof KeyboardLayoutsType;
  isColored: boolean;
}

function Keyboard({ layout, isColored }: KeyboardProps) {
  const keyboardLayout = KeyboardLayouts[layout];

  return (
    <KeyRowsList>
      {keyboardLayout.length &&
        keyboardLayout.map((row, i) => (
          <Li key={`${i}`}>
            <KeyList>
              {row.length &&
                row.map(({ label, finger, flex }, j) => (
                  <KeyListItem key={`${i + '-' + j}`} $flex={flex}>
                    <Key $isisColored={isColored} $finger={finger}>
                      {label}
                    </Key>
                  </KeyListItem>
                ))}
            </KeyList>
          </Li>
        ))}
    </KeyRowsList>
  );
}

export default Keyboard;
