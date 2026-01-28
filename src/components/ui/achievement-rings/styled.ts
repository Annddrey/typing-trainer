import styled from 'styled-components';
import OneRingImg from '@/assets/one-ring.svg';
import TwoRingImg from '@/assets/two-ring.svg';
import ThreeRingImg from '@/assets/three-ring.svg';
import { AchievementRingsProps } from './achievement-rings';

interface Props {
  $oneRing?: boolean;
  $twoRing?: boolean;
  $threeRing?: boolean;
}

export const RingsWrapper = styled.div<AchievementRingsProps>`
  position: relative;
  width: ${({ size, theme }) => (size ?? 60) / theme.oneRem}rem;
  height: ${({ size, theme }) => (size ?? 60) / theme.oneRem}rem;
  transition: transform 0.15s ease-in-out;

  &:hover {
    transform: scale(1.2);
  }
`;

export const OneRing = styled(OneRingImg)<Props>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  color: ${({ $oneRing, theme }) =>
    $oneRing ? theme.colors.primary : theme.colors.secondary};
`;

export const TwoRing = styled(TwoRingImg)<Props>`
  position: absolute;
  top: 20%;
  left: 20%;
  right: 20%;
  bottom: 20%;
  color: ${({ $twoRing, theme }) =>
    $twoRing ? theme.colors.primary : theme.colors.secondary};
`;

export const ThreeRing = styled(ThreeRingImg)<Props>`
  position: absolute;
  top: 40%;
  left: 40%;
  right: 40%;
  bottom: 40%;
  color: ${({ $threeRing, theme }) =>
    $threeRing ? theme.colors.primary : theme.colors.secondary};
`;
