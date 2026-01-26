import styled from 'styled-components';

export const StyledButton = styled.button`
  background-color: #ffffff00;
  border: none;
  padding: 0.25rem;
  width: 100%;
  height: auto;
  line-height: 0;
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }
`;
