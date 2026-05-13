import { useAnimate } from 'motion/react';

type AnimateFunction = ReturnType<typeof useAnimate>[1];

export const typoAnimation = (animate: AnimateFunction, initColor: string) => {
  animate(
    '.symbol',
    { color: [initColor, '#ffffff', initColor] },
    { duration: 0.7, ease: 'easeOut' }
  );

  animate(
    '.error-highlight',
    {
      display: ['none', 'block', 'none'],
      scaleX: [0, 1, 0],
      opacity: [0, 1, 0],
    },
    { duration: 0.7, ease: 'easeOut' }
  );
};
