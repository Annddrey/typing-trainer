import styled from 'styled-components';

export const BackgroundLine = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.secondary};
  overflow: hidden;
`;

export const ProgressLine = styled.div<{ $progressPercent: number }>`
  position: absolute;
  left: 0;
  height: 100%;
  width: 100%;
  transform: scaleX(${({ $progressPercent }) => $progressPercent / 100});
  transform-origin: left;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.primary};
  transition: transform 0.25s ease-in;
`;
