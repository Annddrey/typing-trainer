import styled from 'styled-components';
import { DefaultLink } from '@/components/styled';

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 28rem;
  max-width: 100%;
`;

export const Heading = styled.h2`
  margin: 0;
  padding-right: 1.5rem;
  font-size: 1.5rem;
  line-height: 1.3;
`;

export const Description = styled.p`
  margin: 0;
  line-height: 1.5;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Choices = styled.fieldset`
  display: flex;
  flex-direction: column;
  gap: 1rem;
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
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export const DocumentLink = styled(DefaultLink)`
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: underline;
  text-underline-offset: 0.15em;
`;

export const ErrorText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.error};
  line-height: 1.5;
`;
