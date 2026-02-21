import { Title } from '@/components/blocks/login/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const SectionInner = styled.div`
  padding: 7.5rem 0;
  margin: 0 auto;
  max-width: 25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 30rem;
  }
`;

export const StyledTitle = styled(Title)`
  font-size: 2rem;
  line-height: 2rem;
  margin-bottom: 2.8125rem;
  text-align: center;
`;

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 2rem;
  }
`;

export const ButtonsWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  align-items: end;
  flex-wrap: wrap;
  gap: 0.3125rem;
  width: 100%;
  margin-top: 2.25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1rem;
  }
`;

export const CodeTimer = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
