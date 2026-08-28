import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const SectionInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5rem 0;
  gap: 2srem;
  border-top: 0.0625rem solid ${({ theme }) => theme.colors.border};
  border-bottom: 0.0625rem solid ${({ theme }) => theme.colors.border};

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 14.5rem 0;
  }
`;

export const Text = styled(P)`
  width: 17.5rem;
  margin: 0.75rem 0 1.75rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const ForkWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
`;

export const ButtonDescription = styled(P)`
  width: 12rem;
  text-align: center;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
