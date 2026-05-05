import styled from 'styled-components';

const SectionTitleWrapper = styled.div`
  padding-bottom: 1rem;
  margin-bottom: 1.6rem;
  border-bottom: 0.0625rem solid ${({ theme }) => theme.colors.border};

  & > h2,
  & > h3,
  & > h4 {
    letter-spacing: normal;
  }
`;

export default SectionTitleWrapper;
