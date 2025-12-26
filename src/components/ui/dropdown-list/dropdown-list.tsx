import React, { useState } from 'react';
import {
  DropdownListWrapper,
  StyledDropdownList,
  TitleWrapper,
} from './styled';
import Title from '../title/title';

interface DropdownListProps {
  title?: string;
  height?: number;
  bgColor?: string;
  children?: React.ReactNode;
}

function DropdownList({
  title,
  height = 40,
  bgColor,
  children,
}: DropdownListProps) {
  const [listState, SetState] = useState(false);
  return (
    <DropdownListWrapper height={height} $bgColor={bgColor}>
      <TitleWrapper height={height}>
        <Title size={'verySmall'} level={2}>
          {title}
        </Title>
        <button onClick={() => SetState(!listState)}></button>
      </TitleWrapper>
      <StyledDropdownList height={height} $isOpen={listState}>
        <div>{children}</div>
      </StyledDropdownList>
    </DropdownListWrapper>
  );
}

export default DropdownList;
