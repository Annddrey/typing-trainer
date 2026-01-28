import React, { useState, useId } from 'react';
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
  progress?: number;
}

function DropdownList({
  title,
  titleLevel,
  height = 40,
  isShadow,
  bgColor,
  children,
  className,
  progress = 0.01,
}: DropdownListProps) {
  const [listState, SetState] = useState(false);

  const baseId = useId();
  const titleId = `${baseId}-title`;
  const contentId = `${baseId}-content`;

  if (process.env.NODE_ENV !== 'production') {
    if (progress < 0 || progress > 1) {
      console.warn(
        `Loading: progress value ${progress} should be between 0 and 1`
      );
      progress = 0;
    }
  }

  return (
    <DropdownListWrapper
      $height={height}
      $isShadow={isShadow}
      $bgColor={bgColor}
      role="region"
      aria-label="Выпадающий список"
    >
      <TitleWrapper $height={height} $progress={progress}>
        <Title id={titleId} size={'verySmall'} level={titleLevel}>
          {title}
        </Title>

        <DropdownButton
          $height={height}
          onClick={() => SetState(!listState)}
          $isOpen={listState}
          aria-expanded={listState}
          aria-controls={contentId}
          aria-labelledby={titleId}
          aria-label={listState ? 'Свернуть список' : 'Развернуть список'}
        >
          <DropdownButtonImg aria-hidden="true" focusable="false" />
        </DropdownButton>
      </TitleWrapper>

      <ListWrapper $height={height} $isOpen={listState}>
        <StyledDropdownList
          className={className}
          $height={height}
          $isOpen={listState}
          id={contentId}
          role="listbox"
          aria-labelledby={titleId}
          aria-hidden={!listState}
        >
          {children}
        </StyledDropdownList>
      </ListWrapper>
    </DropdownListWrapper>
  );
}

export default DropdownList;
