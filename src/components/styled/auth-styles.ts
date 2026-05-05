import { Breakpoints } from '@/consts';
import styled from 'styled-components';
import Title from '@/components/ui/title/title';

export const AuthWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 7.5rem 0;
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 1.5rem;
  max-width: 25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 2rem;
    max-width: 30rem;
  }
`;

export const AuthTitle = styled(Title)`
  font-size: 1.75rem;
  line-height: 2rem;
  margin-bottom: 3rem;
`;
