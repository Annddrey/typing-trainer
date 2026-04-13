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
