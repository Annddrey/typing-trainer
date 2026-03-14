import styled from 'styled-components';

export const StyledButton = styled.button`
  display: block;
  background-color: #ffffff00;
  border: none;
  width: 100%;
  height: auto;
  color: ${({ theme }) => theme.colors.primary};
  padding: 0;
  line-height: 0;
  box-sizing: border-box;
  transition: color 0.2s ease-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }
`;
