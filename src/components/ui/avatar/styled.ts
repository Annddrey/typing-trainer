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
`;

export const StyledImg = styled.img`
  display: block;
`;
