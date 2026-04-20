import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  display: inline-block;
`;

export const TriggerWrapper = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Menu = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 160px;
  background-color: #ffffff;
  border-radius: 1.5rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  padding: 8px 0;
  z-index: 100;
  display: flex;
  flex-direction: column;

  animation: fadeIn 0.2s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const MenuItem = styled.div`
  font-family: sans-serif;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f5f5;
  }

  & a {
    text-decoration: none;
    color: inherit;
    display: block;
    width: 100%;
  }
`;
