import styled from 'styled-components';
import { StyledTitle } from '@/components/ui/title/styled';

const defaultHeight = 55;

export const DropdownListWrapper = styled.div<{
  $bgColor?: string;
  $height?: number;
  $isShadow?: boolean;
}>`
  position: relative;
  overflow: hidden;
  border-radius: ${({ theme, $height: height }) =>
    ((height ?? defaultHeight) * 0.5) / theme.oneRem}rem;
  min-height: ${({ theme, $height: height }) =>
    (height ?? defaultHeight) / theme.oneRem}rem;
  background-color: ${({ $bgColor }) => $bgColor || '#ffffff'};
  box-shadow: ${({ theme, $isShadow }) =>
    $isShadow ? `0 0 0.625rem ${theme.colors.shadow}` : 'none'};
  z-index: 0;
`;

export const TitleWrapper = styled.div<{ $progress: number; $height: number }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${({ theme, $height: height }) =>
    (height ?? defaultHeight) / theme.oneRem}rem;
  padding: 0.6rem
    ${({ theme, $height: height }) =>
      ((height ?? defaultHeight) * 0.45) / theme.oneRem}rem;
  background-color: ${({ theme }) => theme.colors.secondary};
  border-radius: ${({ theme, $height: height }) =>
    ((height ?? defaultHeight) * 0.5) / theme.oneRem}rem;
  box-sizing: border-box;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: ${({ $progress }) => 100 - $progress * 100}%;
    bottom: 0;
    left: 0;
    border-radius: ${({ theme, $height: height }) =>
      ((height ?? defaultHeight) * 0.5) / theme.oneRem}rem;
    background-color: ${({ theme }) => theme.colors.primary};
    overflow: hidden;
    z-index: -1;
  }

  & > ${StyledTitle} {
    font-size: ${({ theme, $height: height }) =>
      ((height ?? defaultHeight) * 0.4) / theme.oneRem}rem;
    color: #ffffff;
    z-index: 0;
  }
`;

export const ListWrapper = styled.div<{
  $height?: number;
  $isOpen: boolean;
}>`
  z-index: 0;
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.2s ease-out;
  overflow: hidden;

  ${({ $isOpen }) =>
    $isOpen &&
    `
      grid-template-rows: 1fr;
      padding: 0;
    `}
`;

export const StyledDropdownList = styled.ol.attrs(() => ({
  role: 'list',
}))<{
  $height?: number;
  $isOpen: boolean;
}>`
  list-style-type: none;
  padding: 0;
  margin: 0;
  overflow: hidden;
  visibility: hidden;
  transition:
    padding 0.2s ease-out,
    visibility 0s 0.2s;

  ${({ theme, $height, $isOpen }) =>
    $isOpen
      ? `
    padding: ${(($height ?? defaultHeight) * 0.7) / theme.oneRem}rem;
    padding-top: ${(($height ?? defaultHeight) * 0.54 + ($height ?? defaultHeight)) / theme.oneRem}rem;
    visibility: visible;
    transition-delay: 0s;
  `
      : ''}
`;

export const DropdownButton = styled.button`
  position: absolute;
  inset: 0;
  border: 0;
  background: none;
  cursor: pointer;
  padding: 0;
`;

export const DropdownArrowWrapper = styled.div<{
  $height?: number;
  $isOpen: boolean;
}>`
  color: #ffffff;
  width: ${({ theme, $height }) =>
    (($height ?? defaultHeight) * 0.15) / theme.oneRem}rem;
  height: auto;
  transform: rotate(${({ $isOpen }) => ($isOpen ? '90deg' : '0')});
  transition: transform 0.2s ease-out;
  pointer-events: none;
`;
