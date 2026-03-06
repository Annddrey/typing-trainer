import styled, { css } from 'styled-components';
import Title from '@/components/ui/title/title';
import { Breakpoints } from '@/consts';

const SectionSpacing = css`
  @media (max-width: ${Breakpoints.OnlyMobile}) {
    padding: 2rem ${({ theme }) => theme.pageSpacing.basic};
    margin: 0 -${({ theme }) => theme.pageSpacing.basic};

    &:not(:last-child) {
      border-bottom: 0.0625rem solid ${({ theme }) => theme.colors.border};
    }
  }
`;

export const CardTitle = styled(Title)`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const PageInner = styled.div`
  @media (min-width: ${Breakpoints.Tablet}) {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 2rem 0;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    grid-template-columns: repeat(12, 1fr);
    gap: 2.5rem;
    padding: 4rem 0;
  }
`;

export const PageHeaderWrapper = styled.div`
  ${SectionSpacing}
  position: relative;

  @media (min-width: ${Breakpoints.Desktop}) {
    grid-column: 1 / -1;
    grid-row: 1 / 2;
  }
`;

export const ProgramProgressWrapper = styled.div`
  ${SectionSpacing}

  @media (min-width: ${Breakpoints.Desktop}) {
    grid-column: 1 / 8;
    grid-row: 2 / 3;
  }
`;

export const SkillsWrapper = styled.div`
  ${SectionSpacing}
  justify-self: start;

  @media (min-width: ${Breakpoints.Desktop}) {
    grid-column: 8 / -1;
    grid-row: 2 / 3;
    justify-self: auto;
  }
`;
