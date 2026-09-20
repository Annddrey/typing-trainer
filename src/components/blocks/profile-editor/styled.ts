import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 4rem;
  }
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.3125rem;
  width: 100%;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1rem;
  }
`;

export const DeleteWrapper = styled.div`
  max-width: 18.75rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    max-width: 32rem;
  }
`;
