import styled from 'styled-components';
import { Breakpoints } from '@/consts';

const SectionWrapper = styled.div`
  padding: 0 ${({ theme }) => theme.pageSpacing.basic};

  @media (min-width: ${Breakpoints.Tablet}) {
    margin: 0 ${({ theme }) => theme.pageSpacing.tabletMargin};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: ${({ theme }) => theme.pageSpacing.maxWidth};
    margin: 0 auto;
    width: 100%;
  }
`;

export default SectionWrapper;
