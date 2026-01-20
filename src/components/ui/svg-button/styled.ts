import styled from 'styled-components';

export const StyledButton = styled.button`
  background-color: #ffffff00;
  border: none;
  padding: 0.25rem;
  width: 100%;
  height: auto;
  line-height: 0;
  color: ${({ theme }) => theme.colors.primary};

  &:focus-visible {
    outline: 0.25rem solid #00489b57;
    outline-offset: 0.5rem;
    border-radius: 1rem;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }
`;
