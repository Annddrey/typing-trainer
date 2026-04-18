import { Breakpoints } from '@/consts';
import styled from 'styled-components';

const Card = styled.article`
  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2rem;
    border-radius: 1.875rem;
    border: 0.0625rem solid ${({ theme }) => theme.colors.border};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    border-radius: 2.25rem;
  }
`;

export default Card;
