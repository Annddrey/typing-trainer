import styled from 'styled-components';
import { Li, Ul } from '.';

export const SimpleUl = styled(Ul)`
  line-height: inherit;
`;

export const SimpleLi = styled(Li)`
  margin-bottom: 0.75rem;

  &:last-child {
    margin-bottom: 0;
  }
`;
