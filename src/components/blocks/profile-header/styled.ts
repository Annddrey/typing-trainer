import styled from 'styled-components';
import Title from '@/components/ui/title/title';
import { Breakpoints } from '@/consts';
import { P } from '@/components/styled';

export const CardTitle = styled(Title)`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const PageHeaderCardInner = styled.div`
  display: grid;
  grid-template-columns: 3.125rem 1fr;
  grid-template-rows: 1fr 1fr;
  column-gap: 1rem;
  row-gap: 0.375rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-template-columns: 4rem 1fr;
    column-gap: 1.5rem;
    row-gap: 0.5rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    grid-template-columns: 5rem 1fr;
    row-gap: 0.75rem;
  }
`;

export const AvatarWrapper = styled.div`
  width: 3.125rem;
  grid-column: 1 / 2;
  grid-row: 1 / 3;
  align-self: center;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 4rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 5rem;
  }
`;

export const UserNameWrapper = styled.div`
  align-self: end;
  justify-self: start;

  & > ${CardTitle} {
    font-weight: 400;
  }
`;

export const UserEmail = styled(P)`
  align-self: start;
  justify-self: start;
  font-size: 1rem;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ProfileButtonWrapper = styled.div`
  position: absolute;
  top: 50%;
  right: ${({ theme }) => theme.pageSpacing.basic};
  width: 1.25rem;
  transition: transform 0.15s ease-out;

  &:hover {
    transform: rotate(-90deg);
  }

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    transform: translateY(-50%);

    &:hover {
      transform: translateY(-50%) rotate(-90deg);
    }
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 1.5rem;
    top: 1rem;
    right: 1rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 1.75rem;
    top: 1.125rem;
    right: 1.125rem;
  }
`;
