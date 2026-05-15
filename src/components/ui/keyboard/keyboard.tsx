import { Key, KeyList, KeyListItem, KeyRowsList } from './styled';
import кeyboardLayouts from './keyboardLayouts';
import { Li } from '@/components/styled';
import { useMemo } from 'react';
import { isUpperCaseUnicode } from '@/utils/helpers';

interface KeyboardProps {
  currentKey?: string;
  layout?: keyof KeyboardLayouts;
  isShowCurrentKey?: boolean;
  isFingerColoring: boolean;
  isShowKeyboard?: boolean;
}

function Keyboard({
  currentKey = '',
  layout = 'qwerty',
  isShowCurrentKey = false,
  isFingerColoring,
  isShowKeyboard = true,
}: KeyboardProps) {
  const keyboardLayout = кeyboardLayouts[layout];
  const isUpperCase = useMemo(
    () => isUpperCaseUnicode(currentKey),
    [currentKey]
  );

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
                          ((typeof label === 'string' &&
                            label === currentKey.toLowerCase()) ||
                            (label === 'space' && currentKey === ' '))
                        }
                        $isColored={isFingerColoring}
                        $finger={finger}
                        $isUpperCase={
                          typeof label === 'string' &&
                          label.length === 1 &&
                          isUpperCase
                        }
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
