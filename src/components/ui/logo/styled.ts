import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Breakpoints } from '@/consts';

export const StyledLink = styled(Link)`
  display: flex;
  color: ${({ theme }) => theme.colors.textPrimary};
  text-decoration: none;
  transition: opacity 0.15s ease-out;

  &:hover {
    opacity: 0.6;
  }
`;

export const StyledImg = styled.img`
  height: 1.25rem;
  width: auto;
  margin: auto 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 1.5rem;
  }
`;
