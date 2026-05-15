import { Li, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const KeyRowsList = styled(Ul)`
  display: flex;
  flex-direction: column;
  width: 18.75rem;
  gap: 0.1168rem;
  font-weight: 500;
  color: #424242;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 43rem;
    gap: 0.2675rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 50rem;
    gap: 0.3106rem;
  }
`;

export const KeyList = styled(Ul)`
  display: flex;
  justify-content: center;
  gap: 0.1168rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 0.2675rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 0.3106rem;
  }
`;

export const KeyListItem = styled(Li)<{ $flex: 0 | 1 }>`
  flex: ${({ $flex }) => $flex};
  display: flex;
  justify-content: center;
  align-items: center;
  height: 1.1643rem;
  min-width: 1.1643rem;
  max-width: 7.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 2.6706rem;
    min-width: 2.6706rem;
    max-width: 17.375rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    height: 3.1056rem;
    min-width: 3.1056rem;
    max-width: 20.25rem;
  }
`;

export const Key = styled.span<{
  $finger: number;
  $isColored: boolean;
  $isDesired: boolean;
  $isUpperCase?: boolean;
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0.375rem;
  font-size: 0.25rem;
  font-weight: 500;
  line-height: 1;
  background-color: ${({ theme, $finger, $isColored }) =>
    $isColored && $finger >= 0 && $finger < theme.colors.finger.length
      ? theme.colors.finger[$finger]
      : theme.colors.secondary};
  box-sizing: border-box;
  border-radius: 0.292rem;
  ${({ $isUpperCase }) => $isUpperCase && 'text-transform: uppercase;'}

  ${({ theme, $isDesired }) =>
    $isDesired ? `outline: 0.125rem solid ${theme.colors.primary};` : ''}

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 0.7rem;
    border-radius: 0.6676rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 0.75rem;
    border-radius: 0.7764rem;
  }
`;
