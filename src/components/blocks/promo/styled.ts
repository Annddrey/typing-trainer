import styled from 'styled-components';
import { P } from '@/components/styled';
import KeyBoardImg from '@/assets/keyboard.svg';
import { Breakpoints } from '@/consts';

export const StyledSection = styled.section`
  padding: 30px 0;
  background: ${({ theme }) =>
    `linear-gradient(to bottom, ${theme.colors.surfaceAlt1}, 85%, ${theme.colors.bg})`};
  background-color: ${({ theme }) => theme.colors.surfaceAlt1};

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 40px 0;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 50px 0;
  }
`;

export const SectionInner = styled.div`
  display: flex;
  flex-direction: column;

  @media (min-width: ${Breakpoints.Desktop}) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 70px 20px;
  }
`;

export const TitleWrapper = styled.div`
  max-width: 26.5625rem;
  margin: 0 auto 16px;

  @media (min-width: ${Breakpoints.Tablet}) {
    max-width: 42.5rem;
    margin-bottom: 32px;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    grid-column: 1 / 3;
    grid-row: 1 / 2;
    max-width: 56.25rem;
    margin-bottom: 0;
  }
`;

export const StyledDescription = styled(P)`
  text-align: center;
  line-height: 1.17;
  max-width: 26.5625rem;
  margin: 0 auto;

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: ${({ theme }) => theme.typography.fontSizes.md};
    max-width: 49rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    grid-column: 2 / 3;
    grid-row: 2 / 3;
    text-align: start;
  }
`;

export const StyledKeyboard = styled(KeyBoardImg)`
  width: 300px;
  height: auto;
  margin: 30px auto 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 650px;
    margin-top: 40px;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 590px;
    margin: 0;
    margin-left: auto;
    grid-column: 1 / 2;
    grid-row: 2 / 3;
    align-self: start;
  }
`;
