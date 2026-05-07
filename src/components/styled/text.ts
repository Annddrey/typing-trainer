import styled from 'styled-components';
import { P } from '.';

const Text = styled(P)`
  margin-bottom: 1.25rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

export default Text;
