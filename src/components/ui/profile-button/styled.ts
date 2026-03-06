import styled from 'styled-components';

export const ButtonWrapper = styled.div`
  width: 2.5rem;
  height: auto;
  line-height: 0;
  color: #ffffff;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;
