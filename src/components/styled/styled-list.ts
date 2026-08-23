import styled from 'styled-components';
import { Li, Ul } from '.';

export const StyledUl = styled(Ul)`
  line-height: 1.5;
  margin-left: 0.5rem;

  & > li {
    position: relative;
    padding-left: 1.25rem;
  }

  & > li::after {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    top: 0.625em;
    width: 0.5rem;
    height: 0.5rem;
    background-color: ${({ theme }) => theme.colors.primary};
    border-radius: 50%;
  }
`;

export const StyledOl = styled.ol`
  & > li {
    list-style-type: symbosl;
  }
`;

export const StyledLi = styled(Li)`
  margin-bottom: 0.75rem;

  &:last-child {
    margin-bottom: 1.25rem;
  }
`;
