import styled from 'styled-components';

const RotatingWrapper = styled.div`
  transition: transform 0.15s ease-out;

  &:hover {
    transform: rotate(-90deg);
  }
`;

export default RotatingWrapper;
