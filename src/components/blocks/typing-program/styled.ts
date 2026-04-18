import DropdownList from '@/components/ui/dropdown-list/dropdown-list';
import styled from 'styled-components';

export const StyledSection = styled.div`
  padding: 0.625rem 0 6.25rem;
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
