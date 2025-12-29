import { Li } from '@/components/styled';
import DropdownList from '@/components/ui/dropdown-list/dropdown-list';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledSection = styled.div`
  padding: 1.875rem 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2.5rem 0;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 3.125rem 0;
  }
`;

export const ProgramList = styled.ol.attrs(() => ({
  role: 'list',
}))`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.8125rem;
  padding: 0;
  margin: 0;
  list-style-type: none;
`;

export const DropdownListSection = styled(DropdownList)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.1875rem;
`;

export const DropdownListSubsection = styled(DropdownList)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2rem;
`;
