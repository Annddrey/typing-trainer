import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const PopupBackground = styled.div<{ $isActive: boolean }>`
  position: absolute;
  display: ${({ $isActive }) => ($isActive ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: #00000099;
  z-index: 3;
`;

export const StyledPopup = styled.div`
  position: relative;
  padding: 3.125rem;
  border-radius: 2.1875rem;
  background-color: ${({ theme }) => theme.colors.surface};

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 6.25rem;
    border-radius: 3.75rem;
  }
`;

export const CloseButtonWrapper = styled.div`
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  width: 1.375rem;
  margin-top: -0.4rem;
  margin-right: -0.4rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    top: 2.5rem;
    right: 2.5rem;
    width: 2.0625rem;
  }

  & > * {
    color: ${({ theme }) => theme.colors.textSecondary};

    &:hover {
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }
`;
