import styled from 'styled-components';
import DropdownButtonImg from '@/assets/dropdown-button.svg';
import { Li, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const SelectContainer = styled.div`
  position: relative;
`;

export const SelectTrigger = styled.button<{
  $isOpen: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.625rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 1.5625rem;
  font-family: inherit;
  font-weight: 700;
  background-color: #ffffff00;
  color: ${({ theme }) => theme.colors.primary};
  border: 0.125rem solid ${({ theme }) => theme.colors.primary};
  line-height: 1;
  cursor: pointer;
  transition:
    border-color 0.2s ease-out,
    color 0.2s ease-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
    border-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active:not(:disabled) {
    color: ${({ theme }) => theme.colors.primaryLight};
    border-color: ${({ theme }) => theme.colors.primaryLight};
  }

  &:disabled {
    opacity: 35%;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 1.25rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 0.625rem 1.125rem;
    font-size: 1rem;
  }
`;

export const DropdownImg = styled(DropdownButtonImg)<{
  $isOpen: boolean;
}>`
  background: none;
  width: 0.375rem;
  height: auto;
  box-sizing: content-box;
  transition: transform 0.2s ease-out;
  ${({ $isOpen }) => $isOpen && 'transform: rotate(90deg)'};
`;

export const OptionsList = styled(Ul)<{ $isOpen: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  background-color: #ffffff;
  border-radius: 1.5625rem;
  box-shadow: 0 4px 12px ${({ theme }) => theme.colors.shadow};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transform: translateY(${({ $isOpen }) => ($isOpen ? '0' : '-10px')});
  transition:
    opacity 0.2s ease-out,
    transform 0.2s ease-out;
  z-index: 10;
  max-height: 18.75rem;
  overflow-y: auto;
`;

export const OptionItem = styled(Li)<{ $isSelected: boolean }>`
  padding: 0.75rem 1.25rem;
  font-size: 1rem;
  color: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors.primary : '#333333'};
  background-color: ${({ $isSelected }) =>
    $isSelected ? '#f0f0f0' : 'transparent'};
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondaryHover};
  }

  &:first-child {
    border-top-left-radius: 0.5rem;
    border-top-right-radius: 0.5rem;
  }

  &:last-child {
    border-bottom-left-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
  }
`;
