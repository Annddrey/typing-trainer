import React from 'react';

// Finger indices: 0-7, L-to-R, palms down. 0-3: LH, 4-7: RH. Thumbs separate.
const KeyboardLayouts: KeyboardLayoutsType = {
  english: [
    [
      { label: '`', finger: 0, flex: 0 },
      { label: '1', finger: 0, flex: 0 },
      { label: '2', finger: 0, flex: 0 },
      { label: '3', finger: 1, flex: 0 },
      { label: '4', finger: 2, flex: 0 },
      { label: '5', finger: 3, flex: 0 },
      { label: '6', finger: 3, flex: 0 },
      { label: '7', finger: 4, flex: 0 },
      { label: '8', finger: 5, flex: 0 },
      { label: '9', finger: 6, flex: 0 },
      { label: '0', finger: 7, flex: 0 },
      { label: '-', finger: 7, flex: 0 },
      { label: '=', finger: 7, flex: 0 },
      { label: 'Backspace', finger: 7, flex: 1 },
    ],
    [
      { label: 'Tab', finger: 0, flex: 1 },
      { label: 'Q', finger: 0, flex: 0 },
      { label: 'W', finger: 1, flex: 0 },
      { label: 'E', finger: 2, flex: 0 },
      { label: 'R', finger: 3, flex: 0 },
      { label: 'T', finger: 3, flex: 0 },
      { label: 'Y', finger: 4, flex: 0 },
      { label: 'U', finger: 4, flex: 0 },
      { label: 'I', finger: 5, flex: 0 },
      { label: 'O', finger: 6, flex: 0 },
      { label: 'P', finger: 7, flex: 0 },
      { label: '[', finger: 7, flex: 0 },
      { label: ']', finger: 7, flex: 0 },
      { label: '\\', finger: 7, flex: 1 },
    ],
    [
      { label: 'CapsLk', finger: 0, flex: 1 },
      { label: 'A', finger: 0, flex: 0 },
      { label: 'S', finger: 1, flex: 0 },
      { label: 'D', finger: 2, flex: 0 },
      { label: 'F', finger: 3, flex: 0 },
      { label: 'G', finger: 3, flex: 0 },
      { label: 'H', finger: 4, flex: 0 },
      { label: 'J', finger: 4, flex: 0 },
      { label: 'K', finger: 5, flex: 0 },
      { label: 'L', finger: 6, flex: 0 },
      { label: ';', finger: 7, flex: 0 },
      { label: '\'', finger: 7, flex: 0 },
      { label: 'Enter', finger: 7, flex: 1 },
    ],
    [
      { label: 'Shift', finger: 0, flex: 1 },
      { label: 'Z', finger: 0, flex: 0 },
      { label: 'X', finger: 1, flex: 0 },
      { label: 'C', finger: 2, flex: 0 },
      { label: 'V', finger: 3, flex: 0 },
      { label: 'B', finger: 3, flex: 0 },
      { label: 'N', finger: 4, flex: 0 },
      { label: 'M', finger: 4, flex: 0 },
      { label: ',', finger: 5, flex: 0 },
      { label: '.', finger: 6, flex: 0 },
      { label: '/', finger: 7, flex: 0 },
      { label: 'Shift', finger: 7, flex: 1 },
    ],
    [{ label: 'Space', finger: -1, flex: 1 }],
  ],
};

export type KeyboardLayoutsType = {
  english: LayoutType;
};

type LayoutType = KeyType[][];

type KeyType = { label: React.ReactNode; finger: number; flex: 0 | 1 };

export default KeyboardLayouts;
