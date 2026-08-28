import React, { useState, useId, useContext } from 'react';
import DropdownButtonImg from '@/assets/dropdown-button.svg';
import Title, { HeadingTag } from '@/components/ui/title/title';
import {
  DropdownArrowWrapper,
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
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const DropdownContext = React.createContext(true);

function DropdownList({
  title,
  titleLevel,
  height = 40,
  isShadow,
  bgColor,
  children,
  className,
  progress = 0.01,
  isOpen = false,
  onOpenChange,
}: DropdownListProps) {
  const parentOpen = useContext(DropdownContext);

  const isVisible = parentOpen && isOpen;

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
    <DropdownContext.Provider value={isVisible}>
      <DropdownListWrapper
        $height={height}
        $isShadow={isShadow}
        $bgColor={bgColor}
      >
        <TitleWrapper $height={height} $progress={progress}>
          <Title id={titleId} size={'verySmall'} level={titleLevel}>
            {title}
          </Title>

          <DropdownButton
            onClick={() => onOpenChange(!isOpen)}
            aria-expanded={isOpen}
            aria-controls={contentId}
            aria-label={`${isOpen ? 'Свернуть' : 'Развернуть'} ${title}`}
          ></DropdownButton>

          <DropdownArrowWrapper $height={height} $isOpen={isOpen}>
            <DropdownButtonImg aria-hidden="true" focusable="false" />
          </DropdownArrowWrapper>
        </TitleWrapper>

        <ListWrapper $height={height} $isOpen={isVisible}>
          <StyledDropdownList
            className={className}
            $height={height}
            $isOpen={isVisible}
            id={contentId}
            aria-labelledby={titleId}
            aria-hidden={!isVisible}
          >
            {children}
          </StyledDropdownList>
        </ListWrapper>
      </DropdownListWrapper>
    </DropdownContext.Provider>
  );
}

export default DropdownList;
