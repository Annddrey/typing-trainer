import styled from 'styled-components';
import { StyledTitle } from '../title/styled';

interface DropdownListProps {
  height?: number;
  $isOpen: boolean;
}

interface DropdownListWrapperProps {
  $bgColor?: string;
  height?: number;
}

const defaultHeight = 55;

export const DropdownListWrapper = styled.div<DropdownListWrapperProps>`
  position: relative;
  overflow: hidden;
  border-radius: ${({ theme, height }) =>
    ((height ?? defaultHeight) * 0.5) / theme.oneRem}rem;
  min-height: ${({ theme, height }) =>
    (height ?? defaultHeight) / theme.oneRem}rem;
  background-color: ${({ $bgColor }) => $bgColor || '#ffffff'};
  box-shadow: 0 0 0.625rem #d3d3d3;
  z-index: 0;
`;

export const TitleWrapper = styled.div<DropdownListWrapperProps>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${({ theme, height }) => (height ?? defaultHeight) / theme.oneRem}rem;
  padding: 0.6rem
    ${({ theme, height }) =>
      ((height ?? defaultHeight) * 0.5) / theme.oneRem}rem;
  background-color: ${({ theme }) => theme.colors.secondary};
  border-radius: ${({ theme, height }) =>
    ((height ?? defaultHeight) * 0.5) / theme.oneRem}rem;
  box-shadow: 0 0 0.625rem #d3d3d3;
  box-sizing: border-box;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 50%;
    bottom: 0;
    left: 0%;
    border-radius: ${({ theme, height }) =>
      ((height ?? defaultHeight) * 0.5) / theme.oneRem}rem;
    background-color: ${({ theme }) => theme.colors.primary};
    overflow: hidden;
    z-index: 0;
  }

  & > ${StyledTitle} {
    font-size: ${({ theme, height }) =>
      ((height ?? defaultHeight) * 0.4) / theme.oneRem}rem;
    color: #ffffff;
    z-index: 0;
  }
`;

export const StyledDropdownList = styled.ol.attrs(() => ({
  role: 'list',
}))<DropdownListProps>`
  list-style-type: none;
  padding: 0;
  margin: 0;
  z-index: 0;
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.2s ease-out;
  overflow: hidden;

  ${({ theme, height, $isOpen }) =>
    $isOpen
      ? `
    grid-template-rows: 1fr;
    & > div {
     padding: ${((height ?? defaultHeight) * 0.4) / theme.oneRem}rem;
     padding-top: ${((height ?? defaultHeight) * 0.3 + (height ?? defaultHeight)) / theme.oneRem}rem;
    }
  `
      : `padding: 0;`}

  & > div {
    min-height: 0;
    overflow: hidden;
    transition: padding 0.2s ease-out;
  }
`;
