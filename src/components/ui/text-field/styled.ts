import styled from 'styled-components';
import { Breakpoints } from '@/consts';

export const StyledTextField = styled.p`
  position: relative;
  display: block;
  padding: 1.25rem;
  margin: 1rem auto 0;
  width: 18.75rem;
  height: 21.75rem;
  overflow: hidden;
  font-size: 1rem;
  line-height: 1.5;
  font-weight: 500;
  letter-spacing: 0.25rem;
  word-spacing: 0.2rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 2rem;
  box-shadow: 0 0 1rem ${({ theme }) => theme.colors.shadow};
  box-sizing: border-box;

  &:after {
    content: '';
    position: absolute;
    height: 1.75rem;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to top,
      ${({ theme }) => theme.colors.surface} 70%,
      #00000000
    );
    z-index: 1;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2rem;
    margin-top: 1.25rem;
    font-size: 1.5rem;
    width: 43rem;
    height: 24rem;

    &:after {
      height: 2.75rem;
    }
  }
`;

export const CompletedText = styled.span``;

export const TargetSymbol = styled.span``;
