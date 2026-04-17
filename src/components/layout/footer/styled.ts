import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledFooter = styled.footer`
  margin-top: auto;
  color: ${({ theme }) => theme.colors.textPrimary};
  z-index: 1;
  min-height: 3.75rem;
`;

export const FooterWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: inherit;
  padding: ${({ theme }) => theme.spacing.xs}
    ${({ theme }) => theme.pageSpacing.basic};
  box-sizing: border-box;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin: 0 ${({ theme }) => theme.pageSpacing.tabletMargin};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 77.5rem;
    margin: 0 auto;
    width: 100%;
  }
`;

export const Сopyright = styled(P)`
  fotn-size: 16px;
`;
