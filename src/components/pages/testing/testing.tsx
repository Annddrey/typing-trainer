import React from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import ResetImg from '@/assets/reset.svg';
import {
  ControlOptionsWrapper,
  GridCell,
  GridHeader,
  GridRow,
  GridTable,
  RotatingButton,
  SelectLayoutWrapper,
  TableWrapper,
  TestingSection,
  TextField,
} from './styled';
import SVGButton from '@/components/ui/svg-button/svg-button';
import Select from '@/components/ui/select/select';
import { useProgramContext } from '@/context/program-context/program-context';

function Testing() {
  const { programs, currentProgram, setCurrentProgram } = useProgramContext();

  const layoutOptions =
    programs.length > 0
      ? programs.map((program) => ({
          label: program.name,
          value: program.id.toString(),
        }))
      : [];

  const selectedIndex = currentProgram
    ? programs.findIndex((program) => program.id === currentProgram.id)
    : -1;

  const handleSelect = (index: number) => {
    if (index >= 0 && programs.length) {
      setCurrentProgram(programs[index]);
    }
  };

  if (selectedIndex === -1 || layoutOptions.length === 0) {
    return null;
  }

  return (
    <SectionWrapper>
      <TestingSection>
        <ControlOptionsWrapper>
          <RotatingButton>
            <SVGButton icon={ResetImg} ariaLabel="начать заново" />
          </RotatingButton>
          <SelectLayoutWrapper>
            <Select
              name="Раскладка"
              options={layoutOptions}
              onSelected={handleSelect}
              selectedOptionIndex={selectedIndex}
            />
          </SelectLayoutWrapper>
        </ControlOptionsWrapper>

        <TextField>
          С другой стороны постоянный количественный рост и сфера нашей
          активности позволяет оценить значение направлений прогрессивного
          развития. Не следует, однако забывать, что укрепление и развитие
          структуры позволяет оценить значение новых предложений. Товарищи!
          сложившаяся структура организации позволяет выполнять важные задания
          по разработке существенных финансовых и административных условий.
          Равным образом дальнейшее развитие различных форм деятельности влечет
          за собой процесс внедрения и модернизации форм развития.
        </TextField>
      </TestingSection>

      <TableWrapper>
        <GridTable>
          <GridRow>
            <GridHeader>Дата</GridHeader>
            <GridHeader>Точность %</GridHeader>
            <GridHeader>Скорость с/м</GridHeader>
          </GridRow>
          <GridRow>
            <GridCell>16.01.2026</GridCell>
            <GridCell>80</GridCell>
            <GridCell>201</GridCell>
          </GridRow>
          <GridRow>
            <GridCell>09.01.2026</GridCell>
            <GridCell>83</GridCell>
            <GridCell>223</GridCell>
          </GridRow>
          <GridRow>
            <GridCell>20.10.2025</GridCell>
            <GridCell>76</GridCell>
            <GridCell>182</GridCell>
          </GridRow>
          <GridRow>
            <GridCell>18.10.2025</GridCell>
            <GridCell>78</GridCell>
            <GridCell>154</GridCell>
          </GridRow>
          <GridRow>
            <GridCell>28.02.2026</GridCell>
            <GridCell>91</GridCell>
            <GridCell>234</GridCell>
          </GridRow>
        </GridTable>
      </TableWrapper>
    </SectionWrapper>
  );
}

export default Testing;
