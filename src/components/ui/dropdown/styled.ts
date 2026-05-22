import { DefaultLink } from '@/components/styled';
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
  min-width: 12rem;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 1.75rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  z-index: 4;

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

export const MenuItem = styled(DefaultLink)<{ to?: string }>`
  font-family: inherit;
  padding: 0;
  font-family: sans-serif;
  font-weight: 500;
  font-size: 1rem;
  color: #333;
  cursor: pointer;
  transition: background-color 0.2s;
  border: none;
  background: none;
  text-align: center;
  outline-offset: -0.125rem;

  &:hover {
    background-color: #f5f5f5;
  }
`;
