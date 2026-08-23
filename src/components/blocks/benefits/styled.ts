import styled from 'styled-components';
import { Li, Ul } from '@/components/styled';
import { ImgWrapper } from '@/components/ui/feature-card/styled';
import CircleImg from '@/assets/circle.svg?url';
import SquareImg from '@/assets/square.svg?url';
import Triangle from '@/assets/triangle.svg?url';
import { Breakpoints } from '@/consts';

export const StyledSection = styled.section`
  padding: 1.875rem 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2.5rem 0;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 3.125rem 0;
  }
`;

export const SectionInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const StyledUl = styled(Ul)`
  display: grid;
  grid-template-columns: 1fr;
  width: 100%;
  gap: 40px;

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-template-columns: 1fr 1fr 1fr;
    gap: 50px;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 64px;
  }
`;

export const StyledLi = styled(Li)`
  & > article > ${ImgWrapper}::before {
    width: 4rem;
    height: 4rem;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  &:nth-child(3n + 1) > article > ${ImgWrapper}::before {
    background-image: url(${SquareImg});
  }

  &:nth-child(3n + 2) > article > ${ImgWrapper}::before {
    background-image: url(${CircleImg});
  }

  &:nth-child(3n) > article > ${ImgWrapper}::before {
    background-image: url(${Triangle});
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    & > article > ${ImgWrapper}::before {
      width: 6rem;
      height: 6rem;
    }
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-top: ${({ theme }) => theme.spacing.lg};
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    margin-top: ${({ theme }) => theme.spacing.xl};
  }
`;
