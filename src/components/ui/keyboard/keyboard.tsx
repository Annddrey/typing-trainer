import React from 'react';
import { Key, KeyList, KeyListItem, KeyRowsList } from './styled';
import KeyboardLayouts, { KeyboardLayoutsType } from './keyboardLayouts';
import { Li } from '@/components/styled';

interface KeyboardProps {
  currentKey?: string;
  layout: keyof KeyboardLayoutsType;
  isShowCurrentKey?: boolean;
  isFingerColoring: boolean;
  isShowKeyboard?: boolean;
}

function Keyboard({
  currentKey = '',
  layout,
  isShowCurrentKey = false,
  isFingerColoring,
  isShowKeyboard = true,
}: KeyboardProps) {
  const keyboardLayout = KeyboardLayouts[layout];

  return (
    isShowKeyboard && (
      <KeyRowsList>
        {keyboardLayout.length &&
          keyboardLayout.map((row, i) => (
            <Li key={`${i}`}>
              <KeyList>
                {row.length &&
                  row.map(({ label, finger, flex }, j) => (
                    <KeyListItem key={`${i + '-' + j}`} $flex={flex}>
                      <Key
                        $isDesired={
                          isShowCurrentKey &&
                          (currentKey === label ||
                            (label === 'space' && currentKey === ' '))
                        }
                        $isColored={isFingerColoring}
                        $finger={finger}
                      >
                        {label}
                      </Key>
                    </KeyListItem>
                  ))}
              </KeyList>
            </Li>
          ))}
      </KeyRowsList>
    )
  );
}

export default Keyboard;
