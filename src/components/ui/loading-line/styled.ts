import styled from 'styled-components';

export const BackgroundLine = styled.div`
  position: relative;
  height: 0.25rem;
  width: 12.5rem;
  border-radius: 0.125rem;
  background-color: ${({ theme }) => theme.colors.secondary};
  overflow: hidden;
  margin: 0 auto;
  margin-top: 50px;
`;

export const ProgressLine = styled.div<{ $progressPercent: number }>`
  position: absolute;
  left: 0;
  height: 100%;
  width: 100%;
  transform: scaleX(${({ $progressPercent }) => $progressPercent / 100});
  transform-origin: left;
  border-radius: 0.125rem;
  background-color: ${({ theme }) => theme.colors.primary};
  transition: transform 0.25s ease-in;
`;
