import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const StyledLink = styled(Link)`
  font-size: 1.25rem;
  line-height: 1.4;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
  text-decoration: none;
`;
