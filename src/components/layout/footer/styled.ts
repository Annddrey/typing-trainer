import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledFooter = styled.footer`
  margin-top: auto;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 -0.125rem 0.25rem #00000012;
  z-index: 1;

  @media (min-width: ${Breakpoints.Desktop}) {
    min-height: 3.75rem;
  }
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
