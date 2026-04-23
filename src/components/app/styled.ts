import { Breakpoints } from '@/consts';
import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
html {
  font-size: ${({ theme }) => theme.oneRem}px;
   overflow-y: scroll;
}

html, body, #root {
  height: 100%;
  margin: 0;
  padding: 0;
}

body {
  min-height: 100vh;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.textPrimary};
  background-color: ${(props) => props.theme.colors.bg};

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.125rem;
  }
}

#root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

@keyframes blink {
  from, to {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
`;
