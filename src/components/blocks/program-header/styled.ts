import styled from 'styled-components';

export const SectionInner = styled.header`
  display: grid;
  grid-template-rows: 1fr auto;
  gap: 2rem;
  padding: 2rem 0 0.625rem;
`;

export const StyledPageTitle = styled.h1`
  margin: 0;
  width: min-content;
  overflow: hidden;
  text-align: center;
  font-size: 1.5rem;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.textPrimary};
`;
export const RingWrapper = styled.div`
  align-self: center;
  justify-self: center;
`;
export const SelectWrapper = styled.div`
  justify-self: end;
`;

export const LayoutName = styled.span`
  font-size: 1.25rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
