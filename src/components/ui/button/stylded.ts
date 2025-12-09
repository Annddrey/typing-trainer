import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Breakpoints } from '@/consts';

export const StyledButton = styled(Link)`
  ${(props) => props.theme.mixsins.flexCenter}
  min-width: 110px;
  max-width: 300px;
  min-height: 34px;
  width: fit-content;
  padding: 8px 13px;
  border-radius: 92px;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  font-weight: 700;
  line-height: 14px;
  text-decoration: none;
  color: #ffffff;
  background-color: ${(props) => props.theme.colors.buttonDark};
  border: 2px solid #363636;
  box-sizing: border-box;
  cursor: pointer;

  &:hover {
    background-color: #9d9d9d;
  }

  &:active {
    color: #000000;
    background-color: #ffffff;
  }

  &:hover > span {
    color: inherit;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 11px 18px;
    font-size: 16px;
  }
`;

export const SpanForArrow = styled.span`
  display: flex;
  width: 16px;
  height 8px;
  margin-left: 15px;
  color: #b2ff00;

  @media (min-width: 1440px) {
    width: 20px;
    height: 10px;
    margin-left: 18px;
  }
`;
