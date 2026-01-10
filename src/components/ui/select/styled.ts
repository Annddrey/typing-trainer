import styled from 'styled-components';
import DropdownButtonImg from '@/assets/dropdown-button.svg';
import { Li, Ul } from '@/components/styled';

export const SelectContainer = styled.div<{ $height: number }>`
  position: relative;
  height: ${({ theme, $height }) => $height / theme.oneRem}rem;
  border: ${({ theme, $height }) =>
    ($height * 0.05) / theme.oneRem + 'rem solid ' + theme.colors.primary};
  border-radius: ${({ theme, $height }) => ($height * 0.5) / theme.oneRem}rem;
  box-sizing: border-box;
  cursor: pointer;
`;

export const SelectTrigger = styled.button<{
  $isOpen: boolean;
  $height: number;
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  height: 100%;
  width: 100%;
  padding: 0.5rem ${({ theme, $height }) => ($height * 0.45) / theme.oneRem}rem;
  border: none;
  border-radius: ${({ theme, $height }) => ($height * 0.5) / theme.oneRem}rem;
  font-family: inherit;
  font-size: ${({ theme, $height }) => ($height * 0.4) / theme.oneRem}rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  background-color: #ffffff00;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const DropdownButton = styled(DropdownButtonImg)<{
  $isOpen: boolean;
  $height: number;
}>`
  border: 0;
  padding: 0.5rem;
  margin-right: -0.5rem;
  background: none;
  width: ${({ theme, $height }) => ($height * 0.15) / theme.oneRem}rem;
  height: auto;
  box-sizing: content-box;
  cursor: pointer;
  transition: transform 0.2s ease-out;
  ${({ $isOpen }) => $isOpen && 'transform: rotate(90deg)'};
`;

export const OptionsList = styled(Ul)<{ $isOpen: boolean; $height: number }>`
  position: absolute;
  top: ${({ theme, $height }) => $height / theme.oneRem}rem;
  left: 0;
  right: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  background-color: #ffffff;
  border-radius: ${({ theme, $height }) => ($height * 0.5) / theme.oneRem}rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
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

export const OptionItem = styled(Li)<{ $isSelected: boolean; $height: number }>`
  padding: ${({ theme, $height }) =>
    ($height * 0.3) / theme.oneRem +
    'rem ' +
    ($height * 0.45) / theme.oneRem}rem;
  color: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors.primary : '#333333'};
  background-color: ${({ $isSelected, theme }) =>
    $isSelected ? '#f0f0f0' : 'transparent'};
  cursor: pointer;
  font-size: ${({ theme, $height }) => ($height * 0.35) / theme.oneRem}rem;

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
