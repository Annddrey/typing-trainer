import React from 'react';
import { OneRing, RingsWrapper, ThreeRing, TwoRing } from './styled';

export interface AchievementRingsProps {
  size?: number;
  oneRing?: boolean;
  twoRing?: boolean;
  threeRing?: boolean;
}

function AchievementRings({
  size = 60,
  oneRing = false,
  twoRing = false,
  threeRing = false,
}: AchievementRingsProps) {
  return (
    <RingsWrapper $size={size}>
      <OneRing $oneRing={oneRing} />
      <TwoRing $twoRing={twoRing} />
      <ThreeRing $threeRing={threeRing} />
    </RingsWrapper>
  );
}

export default AchievementRings;
