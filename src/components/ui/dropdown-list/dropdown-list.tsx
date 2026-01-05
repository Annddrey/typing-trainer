import React, { useState } from 'react';
import DropdownButtonImg from '@/assets/dropdown-button.svg';
import Title, { HeadingTag } from '@/components/ui/title/title';
import {
  DropdownButton,
  DropdownListWrapper,
  ListWrapper,
  StyledDropdownList,
  TitleWrapper,
} from './styled';

interface DropdownListProps {
  title?: string;
  titleLevel: HeadingTag;
  height?: number;
  bgColor?: string;
  children?: React.ReactNode;
  className?: string;
  isShadow?: boolean;
}

function DropdownList({
  title,
  titleLevel,
  height = 40,
  isShadow,
  bgColor,
  children,
  className,
}: DropdownListProps) {
  const [listState, SetState] = useState(false);

  return (
    <DropdownListWrapper
      $height={height}
      $isShadow={isShadow}
      $bgColor={bgColor}
    >
      <TitleWrapper $height={height}>
        <Title size={'verySmall'} level={titleLevel}>
          {title}
        </Title>

        <DropdownButton
          $height={height}
          onClick={() => SetState(!listState)}
          $isOpen={listState}
        >
          <DropdownButtonImg />
        </DropdownButton>
      </TitleWrapper>

      <ListWrapper $height={height} $isOpen={listState}>
        <StyledDropdownList
          className={className}
          $height={height}
          $isOpen={listState}
        >
          {children}
        </StyledDropdownList>
      </ListWrapper>
    </DropdownListWrapper>
  );
}

export default DropdownList;
