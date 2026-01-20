import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const PopupBackground = styled.dialog`
  border: none;
  padding: 0;
  background: transparent;
  max-width: 90%;
  max-height: 90%;

  &[open] {
    animation: dialogShow 0.2s ease-in-out;
  }

  @keyframes dialogShow {
    from {
      opacity: 0;
      transform: scale(0.5) translateY(-20px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  &::backdrop {
    background-color: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
  }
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
