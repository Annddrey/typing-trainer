import styled from 'styled-components';
import { Breakpoints } from '@/consts';

const SectionWrapper = styled.div`
  padding: 0 20px;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin: 0 20px;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 1200px;
    margin: 0 auto;
  }
`;

export default SectionWrapper;
