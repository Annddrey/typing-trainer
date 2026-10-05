import styled from 'styled-components';
import { DefaultLink } from '@/components/styled';

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 30rem;

  p {
    margin: 0;
    line-height: 1.5;
  }
`;

export const Choices = styled.fieldset`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: none;

  &:disabled {
    opacity: 0.6;
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const DocumentLink = styled(DefaultLink)`
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: underline;
`;

export const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.error};
`;
