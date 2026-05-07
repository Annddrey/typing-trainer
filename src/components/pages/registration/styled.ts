import { DefaultLink } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const ButtonsWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  align-items: end;
  flex-wrap: wrap;
  gap: 0.3125rem;
  width: 100%;
  margin-top: 2.25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1rem;
  }
`;

export const CodeTimer = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const AlertWrapper = styled.div`
  position: absolute;
  top: 1.25rem;
  right: 0;
  z-index: 1;
`;

export const StyledLink = styled(DefaultLink)`
  transition: color 0.2s ease-out;
  text-decoration: underline;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryHover};
  }
`;

export const ErrorWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  padding-top: 1.25rem;
`;

export const ErrorText = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.error};
`;
