import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { StyledHeader, TitleWrapper } from './styled';
import Title from '@/components/ui/title/title';
import {
  Description,
  StyledLi,
  StyledSection,
  StyledUl,
  SectionTitleWrapper,
  Text,
  SimpleUl,
  SimpleLi,
} from '@/components/styled';
import SEO from '@/components/SEO';
import { AppRoute } from '@/consts';

function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Политика конфиденциальности"
        description="Политика конфиденциальности тренажёра слепой печати Flikky. Узнайте, как мы собираем, используем и защищаем ваши персональные данные."
        canonicalUrl={AppRoute.PRIVACY_POLICY}
      />

      <SectionWrapper>
        <StyledHeader>
          <TitleWrapper>
            <Title level={1} size="big">
              Политика конфиденциальности
            </Title>
          </TitleWrapper>

          <Description>Версия: 30.04.2026</Description>
        </StyledHeader>

        <StyledSection>
          <Text>
            Настоящая Политика конфиденциальности (далее — «Политика»)
            регулирует порядок обработки и защиты персональных данных
            пользователей сервиса для тренировки навыков слепой печати (далее —
            «Пользователи» и «Сервис» соответственно).
          </Text>
          <Text>
            Используя Сервис, Пользователь подтверждает согласие с условиями
            настоящей Политики.
          </Text>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              1. Общие положения
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              1.1. Администрация Сервиса уважает право Пользователей на
              конфиденциальность и обязуется защищать их персональные данные.
            </SimpleLi>
            <SimpleLi>
              1.2. Политика применяется ко всем пользователям Сервиса, которые
              используют регистрацию и/или иные функции, связанные с хранением
              данных на сервере.
            </SimpleLi>
            <SimpleLi>
              1.3. Использование Сервиса регулируется также Федеральным законом
              №152-ФЗ «О персональных данных».
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              2. Какие данные собираются
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              <TitleWrapper>
                <Title level={3} size="small">
                  2.1. При регистрации Пользователя:
                </Title>
              </TitleWrapper>

              <StyledUl>
                <StyledLi>логин (имя пользователя);</StyledLi>
                <StyledLi>адрес электронной почты;</StyledLi>
                <StyledLi>хэш пароля (не в открытом виде);</StyledLi>
                <StyledLi>дата регистрации.</StyledLi>
              </StyledUl>
            </SimpleLi>

            <SimpleLi>
              <TitleWrapper>
                <Title level={3} size="small">
                  2.2. При использовании Сервиса:
                </Title>
              </TitleWrapper>

              <StyledUl>
                <StyledLi>
                  результаты тестирования (скорость, точность набора текста);
                </StyledLi>
                <StyledLi>
                  прогресс выполнения упражнений и достижения (например:
                  скорость, количество ошибок, выполнение условий упражнения);
                </StyledLi>
                <StyledLi>
                  технические данные, необходимые для работы авторизации
                  (JWT-токен в cookie).
                </StyledLi>
              </StyledUl>
            </SimpleLi>

            <SimpleLi>
              <TitleWrapper>
                <Title level={3} size="small">
                  2.3. IP-адрес:
                </Title>
              </TitleWrapper>

              <Text>
                Администрация не использует IP-адреса для идентификации
                пользователей и не обрабатывает их как отдельные данные
                пользователя, однако IP-адрес может автоматически фиксироваться
                серверной инфраструктурой (например, логами веб-сервера) в
                технических целях.
              </Text>
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              3. Режим без регистрации
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              3.1. Сервис может использоваться без регистрации.
            </SimpleLi>
            <SimpleLi>
              3.2. В этом режиме данные о прогрессе и результатах тестирования
              не сохраняются на сервере и не передаются Администрации.
            </SimpleLi>
            <SimpleLi>
              3.3. Все данные в этом режиме могут существовать только в
              оперативной памяти или локальном хранилище устройства Пользователя
              (если реализовано), и не обрабатываются сервером.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              4. Цели обработки данных
            </Title>
          </SectionTitleWrapper>

          <Text>
            Персональные данные Пользователей обрабатываются для следующих
            целей:
          </Text>

          <StyledUl>
            <StyledLi>предоставление доступа к функционалу Сервиса;</StyledLi>
            <StyledLi>регистрация и авторизация пользователей;</StyledLi>
            <StyledLi>
              сохранение прогресса и результатов тестирования;
            </StyledLi>
            <StyledLi>отображение статистики и достижений;</StyledLi>
            <StyledLi>улучшение качества и функциональности Сервиса;</StyledLi>
            <StyledLi>
              обеспечение работы системы восстановления доступа
              (email-подтверждения, сброс пароля);
            </StyledLi>
            <StyledLi>
              отправка сервисных email-уведомлений (при реализации почтового
              сервиса).
            </StyledLi>
          </StyledUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              5. Хранение и защита данных
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              5.1. Пароли пользователей хранятся в виде криптографических хэшей
              с использованием алгоритма BCrypt (BCryptPasswordEncoder).
            </SimpleLi>
            <SimpleLi>
              5.2. Доступ к персональным данным ограничен и защищён средствами
              серверной инфраструктуры.
            </SimpleLi>
            <SimpleLi>
              5.3. Авторизация пользователей осуществляется с использованием
              JWT-токенов, передаваемых через httpOnly cookies.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              6. Хранение данных и сроки
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              6.1. Данные пользователей хранятся на сервере бессрочно, пока
              учетная запись активна.
            </SimpleLi>
            <SimpleLi>
              6.2. После удаления учетной записи данные пользователя могут
              сохраняться в базе данных в обезличенном или помеченном как
              удалённый виде (soft delete).
            </SimpleLi>
            <SimpleLi>
              6.3. Полное физическое удаление связанных данных может быть
              ограничено технической сложностью и зависимостями между таблицами.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              7. Удаление аккаунта
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>7.1. Пользователь может удалить свой аккаунт.</SimpleLi>
            <SimpleLi>
              <Text>7.2. При удалении аккаунта:</Text>
              <StyledUl>
                <StyledLi>доступ к аккаунту блокируется;</StyledLi>
                <StyledLi>учетная запись помечается как удалённая;</StyledLi>
                <StyledLi>
                  восстановление аккаунта возможно при повторной регистрации с
                  использованием той же электронной почты.
                </StyledLi>
              </StyledUl>
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              8. Файлы cookie и локальные данные
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              8.1. Сервис использует cookie только для хранения JWT-токена
              авторизации.
            </SimpleLi>
            <SimpleLi>
              8.2. Cookie имеют тип httpOnly и не доступны через JavaScript.
            </SimpleLi>
            <SimpleLi>
              8.3. Дополнительные cookies или локальные хранилища могут
              использоваться только для технической работы авторизации.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              9. Передача данных третьим лицам
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              9.1. Администрация не передает персональные данные пользователей
              третьим лицам, за исключением случаев, предусмотренных
              законодательством Российской Федерации.
            </SimpleLi>
            <SimpleLi>
              9.2. Для отправки email-уведомлений и кодов подтверждения
              используется сторонний почтовый сервис. Такой сервис обрабатывает
              адрес электронной почты Пользователя исключительно в целях
              доставки сообщений и не использует данные в иных целях.
            </SimpleLi>
            <SimpleLi>
              9.3. Сервис не использует сторонние аналитические системы (Google
              Analytics, Яндекс.Метрика и аналогичные) на момент публикации
              данной Политики.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              10. Безопасность
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              10.1. Администрация принимает разумные технические и
              организационные меры для защиты данных пользователей.
            </SimpleLi>
            <SimpleLi>
              10.2. Однако Пользователь понимает, что ни один способ передачи
              или хранения данных не является абсолютно безопасным.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              11. Несовершеннолетние пользователи
            </Title>
          </SectionTitleWrapper>

          <SimpleUl>
            <SimpleLi>
              11.1. Сервис не устанавливает строгих возрастных ограничений,
              однако рекомендуется использование лицами старше 14 лет.
            </SimpleLi>
            <SimpleLi>
              11.2. Администрация не осуществляет намеренный сбор данных лиц
              младше установленного возраста без согласия законных
              представителей.
            </SimpleLi>
          </SimpleUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              12. Права пользователя
            </Title>
          </SectionTitleWrapper>

          <Text>Пользователь имеет право:</Text>
          <StyledUl>
            <StyledLi>получить информацию о своих данных;</StyledLi>
            <StyledLi>изменить данные профиля;</StyledLi>
            <StyledLi>удалить учетную запись;</StyledLi>
            <StyledLi>
              отозвать согласие на обработку данных путем прекращения
              использования Сервиса и удаления аккаунта.
            </StyledLi>
          </StyledUl>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              13. Изменения Политики
            </Title>
          </SectionTitleWrapper>
          <Text>
            Администрация вправе вносить изменения в настоящую Политику.
            Актуальная версия всегда доступна в Сервисе.
          </Text>
        </StyledSection>

        <StyledSection>
          <SectionTitleWrapper>
            <Title level={2} size="medium">
              14. Контакты
            </Title>
          </SectionTitleWrapper>

          <address>
            <Text>
              По вопросам обработки персональных данных Пользователь может
              обратиться к Администрации:
            </Text>
            <Text>
              Email: <a href="mailto:support@flikky.ru">support@flikky.ru</a>
            </Text>
          </address>
        </StyledSection>
      </SectionWrapper>
    </>
  );
}

export default PrivacyPolicy;
