import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 2rem;
  max-width: 28.75rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 2rem;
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

export const Description = styled(P)`
  margin-bottom: 1rem;
`;

export const Fieldset = styled.fieldset`
  display: flex;
  flex-direction: column;
  align-items: start;
  border: none;
  gap: 1rem;
  margin: 0;
  padding: 0;
`;

export const ButtonWrapper = styled.div`
  margin: 0 auto;
`;
