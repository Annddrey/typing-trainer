import React from 'react';
import Card from '@/components/ui/card/card';
import StarImg from '@/assets/star.svg';
import LightningImg from '@/assets/lightning.svg';
import { VisuallyHiddenText } from '@/components/styled';
import {
  GridCell,
  GridHeader,
  GridRow,
  GridTable,
  IconWrapper,
  IndicatorText,
  IndicatorWrapper,
} from './styled';

function SkillTable() {
  return (
    <Card>
      <VisuallyHiddenText as="h2">Ваши навыки</VisuallyHiddenText>
      <GridTable>
        <GridRow>
          <GridHeader>Раскладка</GridHeader>
          <GridHeader>
            <IndicatorWrapper>
              <IconWrapper>
                <StarImg />
              </IconWrapper>
              <IndicatorText>Точность %</IndicatorText>
            </IndicatorWrapper>
          </GridHeader>
          <GridHeader>
            <IndicatorWrapper>
              <IconWrapper>
                <LightningImg />
              </IconWrapper>
              <IndicatorText>Скорость с/м</IndicatorText>
            </IndicatorWrapper>
          </GridHeader>
        </GridRow>

        <GridRow>
          <GridCell>Английская</GridCell>
          <GridCell>89</GridCell>
          <GridCell>234</GridCell>
        </GridRow>

        <GridRow>
          <GridCell>Русская</GridCell>
          <GridCell>93</GridCell>
          <GridCell>186</GridCell>
        </GridRow>
      </GridTable>
    </Card>
  );
}

export default SkillTable;
