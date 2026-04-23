import styled from 'styled-components';
import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const StyledArticle = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    align-items: start;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
  }
`;

export const ImgWrapper = styled.div`
  position: relative;
  aspect-ratio: 1 / 1;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 1.25rem;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    overflow: hidden;
    z-index: 0;
  }
`;

export const StyledImg = styled.img`
  margin-bottom: 0.625rem;
  width: 2.8125rem;
  height: auto;
  font-size: 0.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-bottom: 1rem;
    width: 3.4375rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 4rem;
    margin-bottom: 1.375rem;
  }
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  text-align: start;
`;

export const Description = styled(P)`
  line-height: 1.4em;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.25rem;
  }
`;
