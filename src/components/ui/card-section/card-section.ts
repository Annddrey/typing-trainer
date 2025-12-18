import { Breakpoints } from '@/consts';
import styled from 'styled-components';

const CardSection = styled.section`
  padding: 30px ${({ theme }) => theme.pageSpacing.basic};
  background-color: ${({ color, theme }) => color || theme.colors.surfaceAlt1};

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    margin: 0 -${({ theme }) => theme.pageSpacing.basic};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-bottom: 3.125rem;
    padding: ${({ theme }) => theme.spacing.lg};
    border-radius: 1.25rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${({ theme }) => theme.spacing.xl};
    border-radius: 2.5rem;
  }
`;

export default CardSection;
