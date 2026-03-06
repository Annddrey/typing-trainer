import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const PopupBackground = styled.dialog`
  border: none;
  padding: 0;
  background: transparent;
  max-width: 90%;
  max-height: 90%;

  &[open] {
    animation: dialogShow 0.2s ease-out;
  }

  @keyframes dialogShow {
    from {
      transform: scale(0.5);
    }
    to {
      transform: scale(1);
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
  top: 1.75rem;
  right: 1.75rem;
  width: 0.875rem;
  margin-top: -0.4rem;
  margin-right: -0.4rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    top: 2.75rem;
    right: 2.75rem;
    width: 1.25rem;
  }

  & > * {
    color: ${({ theme }) => theme.colors.textSecondary};

    &:hover {
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }
`;
