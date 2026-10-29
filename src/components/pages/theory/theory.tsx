import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import Title from '@/components/ui/title/title';
import Button from '@/components/ui/button/button';
import KeyboardImg from '@/assets/keyboard.jpg';
import ProgramPage1 from '@/assets/program-1.jpg';
import ProgramPage2 from '@/assets/program-2.jpg';
import TypingResults from '@/assets/typing-results.jpg';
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
  SubTitleWrapper,
  StyledFigure,
  StyledFigcaption,
} from './styled';
import SEO from '@/components/SEO';
import { StyledOl } from '@/components/styled/styled-list';

function Theory() {
  return (
    <>
      <SEO
        title="Как научиться печатать вслепую: пошаговое руководство"
        description="Узнайте, как правильно держать руки, ставить пальцы и освоить метод слепой десятипальцевой печати. Пошаговая теория и первые упражнения для новичков на тренажёре Flikky."
        canonicalUrl={AppRoute.THEORY}
      />

      <SectionWrapper>
        <StyledHeader>
          <TitleWrapper>
            <Title level={1} size="big">
              Как научиться печатать вслепую: <br />
              полное руководство для начинающих
            </Title>
          </TitleWrapper>

          <Description>
            Слепой десятипальцевый метод печати — это навык, который экономит
            сотни часов вашей жизни. Вам больше не придётся переводить взгляд с
            экрана на клавиатуру и обратно. Вы сможете печатать быстро, без
            ошибок и не глядя на руки.
          </Description>
        </StyledHeader>

        <StyledSection>
          <P>
            В этой статье мы разберём основные принципы слепой печати, дадим
            практические советы и покажем, как тренироваться на тренажёре
            Flikky, чтобы быстрее освоить навык.
          </P>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              1. Правильная посадка (эргономика)
            </Title>
          </SectionTitleWrapper>

          <Text>
            Прежде чем положить руки на клавиатуру, убедитесь, что вы сидите
            правильно. От этого зависит не только скорость печати, но и ваше
            здоровье.
          </Text>

          <StyledUl>
            <StyledLi>
              <strong>Спина:</strong> держите спину ровно, опирайтесь на спинку
              кресла.
            </StyledLi>
            <StyledLi>
              <strong>Монитор:</strong> экран должен находиться на уровне глаз,
              на расстоянии вытянутой руки.
            </StyledLi>
            <StyledLi>
              <strong>Руки:</strong> локти должны быть согнуты под углом около
              90 градусов. Запястья не должны лежать на столе — они должны
              «парить» над клавиатурой.
            </StyledLi>
            <StyledLi>
              <strong>Клавиатура:</strong> расположите её так, чтобы кисти были
              продолжением предплечий, без изломов.
            </StyledLi>
          </StyledUl>

          <Text>
            Правильная посадка снижает усталость и предотвращает туннельный
            синдром.
          </Text>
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
              Безымянный — <strong>S</strong> (Ы), Средний — <strong>D</strong>{' '}
              (В), Указательный — <strong>F</strong> (А).
            </StyledLi>
            <StyledLi>
              <strong>Правая рука:</strong> Указательный — <strong>J</strong>{' '}
              (О), Средний — <strong>K</strong> (Л), Безымянный —{' '}
              <strong>L</strong> (Д), Мизинец — <strong>;</strong> (Ж).
            </StyledLi>
            <StyledLi>
              <strong>Большие пальцы:</strong> Лежат на клавише Пробела.
            </StyledLi>
          </StyledUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              3. Зоны ответственности пальцев
            </Title>
          </SectionTitleWrapper>

          <Text>
            Клавиатура визуально делится на диагональные зоны. Каждый палец
            отвечает строго за «свои» клавиши. Никогда не нажимайте клавишу
            чужим пальцем.
          </Text>

          <StyledFigure>
            <StyledImg
              src={KeyboardImg}
              alt="Цветовая схема клавиатуры с зонами ответственности каждого пальца"
              width={270}
              height={91}
            />
            <StyledFigcaption>
              Распределение клавиш между пальцами
            </StyledFigcaption>
          </StyledFigure>

          <SubTitleWrapper>
            <Title level={3} size="small">
              Левая рука
            </Title>
          </SubTitleWrapper>

          <StyledUl>
            <StyledLi>Мизинец: Q (Й), A (Ф), Z (Я), 1, 2</StyledLi>
            <StyledLi>Безымянный: W (Ц), S (Ы), X (Ч), 3</StyledLi>
            <StyledLi>Средний: E (У), D (В), C (С), 4</StyledLi>
            <StyledLi>
              Указательный: R (К), F (А), V (М), T (Е), G (П), B (И), 5, 6
            </StyledLi>
          </StyledUl>

          <SubTitleWrapper>
            <Title level={3} size="small">
              Правая рука
            </Title>
          </SubTitleWrapper>

          <StyledUl>
            <StyledLi>
              Указательный: U (Г), J (О), N (Т), Y (Н), H (Р), M (Ь), 7
            </StyledLi>
            <StyledLi>Средний: I (Ш), K (Л), «,» (Б), 8</StyledLi>
            <StyledLi>Безымянный: O (Щ), L (Д), «.» (Ю), 9</StyledLi>
            <StyledLi>Мизинец: P (З), «;» (Ж), «/» (.), 0, -, =</StyledLi>
          </StyledUl>

          <ImportantBox>
            <Text>
              Важно: после нажатия любой клавиши палец должен рефлекторно
              вернуться на свою базу. Например, указательный палец правой руки
              стоит на J (О), но также отвечает за U (Г), Y (Н), H (Р) , N (Т),
              M (Ь). Нажали и вернулись на J.
            </Text>
          </ImportantBox>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              4. Как тренироваться на тренажёре Flikky
            </Title>
          </SectionTitleWrapper>

          <Text>
            Тренажёр Flikky построен по принципу постепенного освоения клавиш:
            от базового среднего ряда до цифр и символов. Вся программа разбита
            на ряды, подсекции и упражнения с конкретными целями по скорости и
            точности.
          </Text>

          <Text>Рекомендуемый алгоритм тренировки:</Text>

          <StyledOl>
            <StyledLi>
              Выберите раскладку (русскую или английскую) и начните со среднего
              ряда — это домашняя позиция, основа слепой печати. Не переходите
              дальше, пока не будете уверенно находить базовые клавиши{' '}
              <strong>
                <kbd>ФЫВА ОЛДЖ</kbd>
              </strong>
              .
            </StyledLi>
            <StyledLi>
              Изучайте подсекции по порядку. Каждая подсекция посвящена
              отдельным клавишам или группе клавиш.
              <StyledFigure>
                <StyledImg
                  src={ProgramPage2}
                  alt="Страница программы упражнений со свернутыми разделами"
                  width={234}
                  height={132}
                />
                <StyledFigcaption>Программа упражнений</StyledFigcaption>
              </StyledFigure>
              <StyledFigure>
                <StyledImg
                  src={ProgramPage1}
                  alt="Страница программы упражнений с открытыми разделами"
                  width={234}
                  height={132}
                />
                <StyledFigcaption>
                  Подсекции программы упражнений
                </StyledFigcaption>
              </StyledFigure>
            </StyledLi>
            <StyledLi>
              Работайте с целями упражнений. В каждом упражнении есть три цели:
              уложиться в допустимое количество ошибок, набрать целевую скорость
              и пройти без единой ошибки. Но не обязательно сразу достигать всех
              трёх. Сначала достаточно выполнить норматив по допустимым ошибкам
              и целевой скорости. Идеальная точность «без ошибок» может
              подождать — к ней можно вернуться позже.
              <StyledFigure>
                <StyledImg
                  src={TypingResults}
                  alt="Достижения по выполненному упражнению"
                  width={234}
                  height={132}
                />
                <StyledFigcaption>Цели упражнения</StyledFigcaption>
              </StyledFigure>
            </StyledLi>
            <StyledLi>
              Пропускайте сложные упражнения. Если какое-то упражнение даётся
              тяжело и вы чувствуете, что концентрация падает, — переходите к
              следующему. Главное не бросать его навсегда. Вернитесь через
              несколько дней, когда мышечная память укрепится, и попробуйте
              снова. Часто то, что казалось невозможным, вдруг получается.
            </StyledLi>
            <StyledLi>
              Используйте виртуальную клавиатуру. На первых этапах она
              подсвечивает нужные клавиши, помогая не смотреть на руки.
              Отключите её, когда почувствуете уверенность, чтобы развивать
              именно мышечную память, а не полагаться на подсказки.
            </StyledLi>
            <StyledLi>
              Следите за прогрессом. Тренажёр показывает ваши достижения.
              Отмечайте, в каких упражнениях вы не достигли всех целей, и
              периодически возвращайтесь к ним. Это поможет закрыть пробелы без
              лишнего стресса.
            </StyledLi>
            <StyledLi>
              Переходите между рядами последовательно. Средний ряд → верхний →
              нижний → цифры → Shift. Каждый следующий ряд опирается на
              предыдущий, поэтому не спешите, но и не застревайте на одном
              месте.
            </StyledLi>
            <StyledLi>
              Занимайтесь регулярно. 20–30 минут в день достаточно, чтобы навык
              закреплялся, а руки не уставали. Лучше короткие ежедневные
              тренировки, чем долгие, но редкие.
            </StyledLi>
          </StyledOl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              5. Скорость и прогресс: чего ожидать
            </Title>
          </SectionTitleWrapper>

          <StyledUl>
            <StyledLi>
              Первые дни: дискомфорт, медленно, хочется смотреть на клавиши. Это
              нормально.
            </StyledLi>
            <StyledLi>
              Через 3–4 недели регулярных тренировок (по 20–30 минут в день) вы
              будете уверенно находить базовые ряды.
            </StyledLi>
            <StyledLi>
              Через 1–3 месяца скорость обычно достигает 150–250 знаков в минуту
              при высокой точности.
            </StyledLi>
            <StyledLi>
              Полное освоение всех рядов и цифр может занять до полугода.
            </StyledLi>
          </StyledUl>

          <Text>
            Не сравнивайте себя с другими — прогресс у всех разный. Главное —
            регулярность.
          </Text>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              6. Типичные ошибки новичков
            </Title>
          </SectionTitleWrapper>

          <StyledUl>
            <StyledLi>
              <strong>Подглядывание на клавиатуру.</strong> Боритесь с этим с
              помощью виртуальной подсказки на экране — она позволяет видеть
              клавиши, не опуская глаз.
            </StyledLi>
            <StyledLi>
              <strong>Печать одним-двумя пальцами.</strong> Строго следуйте
              зонам ответственности. Если палец тянется не к той клавише —
              остановитесь и повторите.
            </StyledLi>
            <StyledLi>
              <strong>Слишком высокая скорость в начале.</strong> Точность
              важнее скорости. Скорость придёт сама за счёт мышечной памяти.
            </StyledLi>
            <StyledLi>
              <strong>Запястья лежат на столе.</strong> Держите их на весу,
              чтобы избежать перенапряжения.
            </StyledLi>
            <StyledLi>
              <strong>Игнорирование мизинцев.</strong> Они слабые, но без них не
              освоить полноценный десятипальцевый метод.
            </StyledLi>
          </StyledUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              9. Заключение
            </Title>
          </SectionTitleWrapper>

          <Text>
            Теория освоена. Теперь самое важное — практика. Помните: регулярные
            короткие тренировки эффективнее длинных, но редких. Начните прямо
            сейчас — выберите раскладку и приступайте к среднему ряду.
          </Text>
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
