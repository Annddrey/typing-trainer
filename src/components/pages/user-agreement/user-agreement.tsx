import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { StyledHeader, TitleWrapper } from './styled';
import Title from '@/components/ui/title/title';
import {
  Description,
  SectionTitleWrapper,
  SimpleLi,
  SimpleUl,
  StyledLi,
  StyledSection,
  StyledUl,
  Text,
} from '@/components/styled';
import SEO from '@/components/SEO';
import { AppRoute } from '@/consts';

function UserAgreement() {
  return (
    <>
      <SEO
        title="Пользовательское соглашение"
        description="Условия использования онлайн-тренажёра Flikky. Ознакомьтесь с правилами, правами и обязанностями пользователей."
        canonicalUrl={AppRoute.USER_AGREEMENT}
      />

      <SectionWrapper>
        <StyledHeader>
          <TitleWrapper>
            <Title level={1} size="big">
              Пользовательское соглашение
            </Title>
          </TitleWrapper>

          <Description>Версия: 30.04.2026</Description>
        </StyledHeader>

        <StyledSection>
          <Text>
            Настоящее Пользовательское соглашение (далее — «Соглашение»)
            регулирует отношения между пользователем (далее — «Пользователь») и
            владельцем сервиса (далее — «Администрация») в отношении
            использования приложения/веб-сервиса для тренировки навыков слепой
            печати (далее — «Сервис»).
          </Text>
          <Text>
            Используя Сервис, Пользователь подтверждает, что ознакомился и
            согласен с условиями настоящего Соглашения и Политики
            конфиденциальности.
          </Text>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              1. Общие положения
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              1.1. Сервис представляет собой программное обеспечение для
              обучения слепой печати, прохождения тренировочных упражнений и
              тестирования скорости и точности набора текста.
            </SimpleLi>
            <SimpleLi>
              <Text>1.2. Сервис может использоваться в двух режимах:</Text>

              <StyledUl>
                <StyledLi>
                  без регистрации — с локальным хранением данных на устройстве
                  Пользователя;
                </StyledLi>
                <StyledLi>
                  с регистрацией — с сохранением данных на сервере
                  Администрации.
                </StyledLi>
              </StyledUl>
            </SimpleLi>
            <SimpleLi>
              1.3. В режиме без регистрации данные Пользователя не передаются
              Администрации и не обрабатываются на сервере.
            </SimpleLi>
            <SimpleLi>
              1.4. Результаты тестирования и тренировок не сохраняются локально
              и не передаются на сервер без явных действий Пользователя
              (например, регистрации).
            </SimpleLi>
            <SimpleLi>
              1.5. Использование Сервиса означает полное и безоговорочное
              принятие условий настоящего Соглашения.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              2. Регистрация и учетная запись
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              2.1. Для доступа к дополнительным функциям Сервиса Пользователь
              может создать учетную запись.
            </SimpleLi>
            <SimpleLi>2.2. Регистрация является добровольной.</SimpleLi>
            <SimpleLi>
              2.3. При регистрации Пользователь обязуется предоставлять
              достоверные данные.
            </SimpleLi>
            <SimpleLi>
              2.4. Пользователь самостоятельно несет ответственность за
              сохранность данных для входа (логин и пароль) и все действия,
              совершенные под его учетной записью.
            </SimpleLi>
            <SimpleLi>
              2.5. Администрация не несет ответственности за несанкционированный
              доступ к учетной записи, возникший по вине Пользователя.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              3. Условия использования Сервиса
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              3.1. Пользователь обязуется использовать Сервис только в законных
              целях.
            </SimpleLi>

            <SimpleLi>
              <Text>3.2. Запрещается:</Text>

              <StyledUl>
                <StyledLi>пытаться нарушить работу Сервиса;</StyledLi>
                <StyledLi>
                  осуществлять взлом, декомпиляцию или вмешательство в работу
                  Сервиса;
                </StyledLi>
                <StyledLi>
                  использовать автоматизированные средства (боты, скрипты), если
                  это не разрешено Администрацией.
                </StyledLi>
              </StyledUl>
            </SimpleLi>

            <SimpleLi>
              3.3. Администрация вправе ограничить доступ Пользователя при
              нарушении условий настоящего Соглашения.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              4. Данные и персональная информация
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              4.1. В режиме без регистрации Сервис не собирает и не передает
              персональные данные Пользователя.
            </SimpleLi>

            <SimpleLi>
              4.2. В режиме без регистрации данные о прогрессе хранятся
              исключительно локально на устройстве Пользователя и не передаются
              Администрации.
            </SimpleLi>

            <SimpleLi>
              <Text>
                4.3. При регистрации Администрация может обрабатывать следующие
                данные:
              </Text>

              <StyledUl>
                <StyledLi>имя пользователя (логин);</StyledLi>
                <StyledLi>адрес электронной почты (при наличии);</StyledLi>
                <StyledLi>
                  технические данные (IP-адрес, информация об устройстве);
                </StyledLi>
                <StyledLi>
                  данные о прогрессе и результатах тестирования.
                </StyledLi>
              </StyledUl>
            </SimpleLi>

            <SimpleLi>
              4.4. Обработка персональных данных осуществляется в соответствии с
              Федеральным законом №152-ФЗ «О персональных данных».
            </SimpleLi>

            <SimpleLi>
              4.5. Персональные данные используются исключительно для
              обеспечения работы Сервиса, сохранения прогресса и отображения
              статистики.
            </SimpleLi>

            <SimpleLi>
              4.6. Администрация не передает персональные данные третьим лицам,
              за исключением случаев, предусмотренных законодательством
              Российской Федерации.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              5. Интеллектуальная собственность
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              5.1. Все элементы Сервиса (код, дизайн, тексты, графика)
              принадлежат Администрации или используются на законных основаниях.
            </SimpleLi>

            <SimpleLi>2.2. Регистрация является добровольной.</SimpleLi>

            <SimpleLi>
              5.2. Пользователю предоставляется право использования Сервиса
              исключительно в личных некоммерческих целях.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              6. Ограничение ответственности
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              6.1. Сервис предоставляется на условиях «как есть» (as is).
            </SimpleLi>
            <SimpleLi>
              6.2. Администрация не гарантирует достижение Пользователем
              каких-либо результатов обучения.
            </SimpleLi>
            <SimpleLi>
              <Text>6.3. Администрация не несет ответственности за:</Text>

              <StyledUl>
                <StyledLi>временную недоступность Сервиса;</StyledLi>
                <StyledLi>потерю данных на устройстве Пользователя;</StyledLi>
                <StyledLi>действия Пользователя или третьих лиц.</StyledLi>
              </StyledUl>
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              7. Блокировка доступа
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              7.1. Администрация вправе ограничить или прекратить доступ
              Пользователя при нарушении настоящего Соглашения.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              8. Изменение условий
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              8.1. Администрация вправе изменять настоящее Соглашение.
            </SimpleLi>

            <SimpleLi>
              8.2. Новая редакция вступает в силу с момента публикации.
            </SimpleLi>

            <SimpleLi>
              8.3. Продолжение использования Сервиса означает согласие с
              обновленными условиями.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size={'medium'}>
              10. Контакты
            </Title>
          </SectionTitleWrapper>

          <address>
            <Text>
              По вопросам использования Сервиса:{' '}
              <a href="mailto:support@flikky.ru">support@flikky.ru</a>
            </Text>
          </address>
        </StyledSection>
      </SectionWrapper>
    </>
  );
}

export default UserAgreement;
