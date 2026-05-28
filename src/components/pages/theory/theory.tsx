import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import Title from '@/components/ui/title/title';
import Button from '@/components/ui/button/button';
import KeyboardImg from '@/assets/keyboard.jpg';
import { AppRoute } from '@/consts';
import {
  DefaultLink,
  Description,
  P,
  StyledLi,
  StyledSection,
  StyledUl,
  SectionTitleWrapper,
  Text,
} from '@/components/styled';
import {
  StyledHeader,
  TitleWrapper,
  KeyBoardShowCase,
  Key,
  KeyBump,
  EngKeySimbol,
  RusKeySimbol,
  ImportantBox,
  CtaSection,
  StyledImg,
} from './styled';
import SEO from '@/components/SEO';

function Theory() {
  return (
    <>
      <SEO
        title="Теория слепой печати"
        description="Как правильно держать руки, ставить пальцы и освоить метод слепой десятипальцевой печати. Теоретическая база для начинающих на тренажёре Flikky."
        canonicalUrl={AppRoute.THEORY}
      />

      <SectionWrapper>
        <StyledHeader>
          <TitleWrapper>
            <Title level={1} size="big">
              Искусство слепой печати
            </Title>
          </TitleWrapper>

          <Description>
            Как научиться печатать быстро, без ошибок и не глядя на клавиатуру
          </Description>
        </StyledHeader>

        <StyledSection>
          <P>
            Слепой десятипальцевый метод печати — это навык, который экономит
            сотни часов вашей жизни. Вам больше не придется переводить взгляд с
            экрана на клавиатуру и обратно. В этой статье мы разберем основные
            принципы и дадим советы, которые помогут вам освоить этот навык.
          </P>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              1. Правильная посадка (Эргономика)
            </Title>
          </SectionTitleWrapper>

          <Text>
            Прежде чем положить руки на клавиатуру, убедитесь, что вы сидите
            правильно. От этого зависит не только скорость печати, но и ваше
            здоровье.
          </Text>

          <StyledUl>
            <StyledLi>
              <strong>Спина:</strong> Держите спину ровно, опирайтесь на спинку
              кресла.
            </StyledLi>
            <StyledLi>
              <strong>Монитор:</strong> Экран должен находиться на уровне глаз,
              на расстоянии вытянутой руки.
            </StyledLi>
            <StyledLi>
              <strong>Руки:</strong> Локти должны быть согнуты под углом около
              90 градусов. Запястья не должны лежать на столе — они должны
              «парить» над клавиатурой.
            </StyledLi>
          </StyledUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              2. Исходная позиция рук: ASDF JKL;
            </Title>
          </SectionTitleWrapper>
          <Text>
            Секрет слепой печати заключается в том, что руки всегда находятся в
            одной и той же «домашней» позиции. Отсюда пальцы тянутся к нужным
            клавишам и мгновенно возвращаются обратно.
          </Text>

          <Text>
            Положите указательные пальцы на английские клавиши F (русская А) и J
            (русская О). Нащупайте на них небольшие выступы (насечки) — они
            созданы специально, чтобы находить исходную позицию вслепую, не
            опуская глаз.
          </Text>

          <KeyBoardShowCase>
            <Key>
              <EngKeySimbol>A</EngKeySimbol>
              <RusKeySimbol>Ф</RusKeySimbol>
            </Key>
            <Key>
              <EngKeySimbol>S</EngKeySimbol>
              <RusKeySimbol>Ы</RusKeySimbol>
            </Key>
            <Key>
              <EngKeySimbol>D</EngKeySimbol>
              <RusKeySimbol>В</RusKeySimbol>
            </Key>
            <KeyBump>
              <EngKeySimbol>F</EngKeySimbol>
              <RusKeySimbol>А</RusKeySimbol>
            </KeyBump>
            <KeyBump>
              <EngKeySimbol>J</EngKeySimbol>
              <RusKeySimbol>О</RusKeySimbol>
            </KeyBump>
            <Key>
              <EngKeySimbol>K</EngKeySimbol>
              <RusKeySimbol>Л</RusKeySimbol>
            </Key>
            <Key>
              <EngKeySimbol>L</EngKeySimbol>
              <RusKeySimbol>Д</RusKeySimbol>
            </Key>
            <Key>
              <EngKeySimbol>;</EngKeySimbol>
              <RusKeySimbol>Ж</RusKeySimbol>
            </Key>
          </KeyBoardShowCase>

          <StyledUl>
            <StyledLi>
              <strong>Левая рука:</strong> Мизинец — <strong>A</strong> (Ф),
              Безымянный — <strong>S</strong> (Ы), Средний —<strong>D</strong>{' '}
              (В), Указательный — <strong>F</strong> (А).
            </StyledLi>
            <StyledLi>
              <strong>Правая рука:</strong> Указательный — <strong>J</strong>{' '}
              (О), Средний — <strong>K</strong> (Л), Безымянный —
              <strong>L</strong> (Д), Мизинец — <strong>;</strong> (Ж).
            </StyledLi>
            <StyledLi>
              <strong>Большие пальцы:</strong> Лежат на клавише Пробела. Пробел
              нажимается тем пальцем, рука которого была свободна от печати
              предыдущего символа.
            </StyledLi>
          </StyledUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              3. Зоны ответственности пальцев
            </Title>
          </SectionTitleWrapper>
          <StyledImg
            src={KeyboardImg}
            alt="клавиатура с цветовой разметкой пальцев"
          />
          <Text>
            Клавиатура визуально делится на диагональные зоны. Каждый палец
            отвечает строго за «свои» клавиши. Никогда не нажимайте клавишу
            чужим пальцем.
          </Text>
          <Text>
            Например, указательный палец правой руки стоит на базе{' '}
            <strong>J</strong> (О). Но он также отвечает за нажатие соседних
            клавиш: <strong>U</strong> (Г), <strong>H</strong> (Р),
            <strong>Y</strong> (Н), <strong>N</strong> (Т) и <strong>M</strong>{' '}
            (Ь). После нажатия любой из этих клавиш, палец должен рефлекторно
            вернуться на свою базу — букву <strong>J</strong>.
          </Text>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              4. Главные правила и советы
            </Title>
          </SectionTitleWrapper>
          <ImportantBox>
            <Text>
              Самое главное правило: НИКОГДА НЕ СМОТРИТЕ НА КЛАВИАТУРУ! Если вы
              забыли, где находится буква, посмотрите на виртуальную подсказку
              на экране тренажера, но не опускайте глаза на свои руки.
            </Text>
          </ImportantBox>

          <StyledUl>
            <StyledLi>
              <strong>Точность важнее скорости:</strong> На начальном этапе
              вообще не думайте о скорости. Печатайте медленно, но верно.
              Скорость придет сама за счет мышечной памяти.
            </StyledLi>
            <StyledLi>
              <strong>Ритм:</strong> Старайтесь печатать ритмично, с одинаковыми
              интервалами (как под метроном). Это снижает количество опечаток.
            </StyledLi>
            <StyledLi>
              <strong>Регулярность:</strong> Занимайтесь по 15–20 минут каждый
              день. Ежедневные короткие тренировки работают лучше, чем долгие,
              но редкие.
            </StyledLi>
          </StyledUl>
        </StyledSection>

        <CtaSection>
          <Description>
            Теория пройдена. Пора переходить к практике!
          </Description>

          <Button as={DefaultLink} buttonStyle="primary" to={AppRoute.PROGRAM}>
            Начать тренировку
          </Button>
        </CtaSection>
      </SectionWrapper>
    </>
  );
}

export default Theory;
