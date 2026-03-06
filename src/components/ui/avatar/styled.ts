import styled from 'styled-components';

export const StyledLabel = styled.label<{ $width: number | undefined }>`
  display: block;
  ${({ $width, theme }) => {
    if ($width === undefined) return '';

    const scale = $width / theme.oneRem;
    return `
    width: ${scale}rem;
    height: ${scale}rem;
    `;
  }}

  transition: transform 0.15s ease-in-out;

  &:hover {
    transform: scale(1.15);
  }

  &:active {
    opacity: 0.3;
  }
`;

export const StyledImg = styled.img`
  display: block;
`;
