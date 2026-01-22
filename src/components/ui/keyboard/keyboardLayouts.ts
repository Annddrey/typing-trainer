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
      { label: 'q', finger: 0, flex: 0 },
      { label: 'w', finger: 1, flex: 0 },
      { label: 'e', finger: 2, flex: 0 },
      { label: 'r', finger: 3, flex: 0 },
      { label: 't', finger: 3, flex: 0 },
      { label: 'y', finger: 4, flex: 0 },
      { label: 'u', finger: 4, flex: 0 },
      { label: 'i', finger: 5, flex: 0 },
      { label: 'o', finger: 6, flex: 0 },
      { label: 'p', finger: 7, flex: 0 },
      { label: '[', finger: 7, flex: 0 },
      { label: ']', finger: 7, flex: 0 },
      { label: '\\', finger: 7, flex: 1 },
    ],
    [
      { label: 'CapsLk', finger: 0, flex: 1 },
      { label: 'a', finger: 0, flex: 0 },
      { label: 's', finger: 1, flex: 0 },
      { label: 'd', finger: 2, flex: 0 },
      { label: 'f', finger: 3, flex: 0 },
      { label: 'g', finger: 3, flex: 0 },
      { label: 'h', finger: 4, flex: 0 },
      { label: 'j', finger: 4, flex: 0 },
      { label: 'k', finger: 5, flex: 0 },
      { label: 'l', finger: 6, flex: 0 },
      { label: ';', finger: 7, flex: 0 },
      { label: "'", finger: 7, flex: 0 },
      { label: 'Enter', finger: 7, flex: 1 },
    ],
    [
      { label: 'Shift', finger: 0, flex: 1 },
      { label: 'z', finger: 0, flex: 0 },
      { label: 'x', finger: 1, flex: 0 },
      { label: 'c', finger: 2, flex: 0 },
      { label: 'v', finger: 3, flex: 0 },
      { label: 'b', finger: 3, flex: 0 },
      { label: 'n', finger: 4, flex: 0 },
      { label: 'm', finger: 4, flex: 0 },
      { label: ',', finger: 5, flex: 0 },
      { label: '.', finger: 6, flex: 0 },
      { label: '/', finger: 7, flex: 0 },
      { label: 'Shift', finger: 7, flex: 1 },
    ],
    [{ label: 'space', finger: -1, flex: 1 }],
  ],
};

export type KeyboardLayoutsType = {
  english: LayoutType;
};

type LayoutType = KeyType[][];

type KeyType = { label: React.ReactNode; finger: number; flex: 0 | 1 };

export default KeyboardLayouts;
