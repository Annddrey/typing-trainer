import styled from 'styled-components';

export const StyledButton = styled.button`
  padding: 0;
  width: 3rem;
  height: auto;
  line-height: 0;
  color: #ffffff;
  border: none;
  background: none;
  transition: transform 0.2s ease-in-out;
  cursor: pointer;

  &:hover {
    transform: scale(1.2);
  }
`;
