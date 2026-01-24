import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 2.5rem;
  }
`;

export const Title = styled.h2`
  margin: 0 auto;
  font-size: 1.25rem;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.5rem;
  }
`;

export const Fieldset = styled.fieldset`
  display: flex;
  flex-direction: column;
  align-items: start;
  border: none;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.3125rem;
  width: 100%;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1rem;
  }
`;
