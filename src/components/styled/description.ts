import styled from 'styled-components';
import P from './p';

const Description = styled(P)`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 1.25rem;
`;

export default Description;
