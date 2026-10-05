import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { AppRoute, LEGAL_DOCUMENTS } from '@/consts';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import Button from '@/components/ui/button/button';
import Checkbox from '@/components/ui/checkbox/checkbox';
import SEO from '@/components/SEO';
import {
  AuthForm,
  AuthTitle,
  AuthWrapper,
  DefaultLink,
} from '@/components/styled';
import {
  useAcceptLegalDocumentsMutation,
  useGetLegalStatusQuery,
} from '@/features/legal/legal-api';
import { logoutUser } from '@/features/user/user-slice';
import { progressApi } from '@/features/progress/progress-api';
import { testResultsApi } from '@/features/test-results/test-results-api';
import { Actions, Choices, Content, DocumentLink, ErrorText } from './styled';

function LegalAcceptance() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.user.user);

  const {
    data: legalStatus,
    isSuccess,
    isFetching,
    isError,
    refetch,
  } = useGetLegalStatusQuery(undefined, {
    skip: !user,
  });

  const [acceptLegalDocuments, { isLoading: isSubmitting }] =
    useAcceptLegalDocumentsMutation();

  const [userAgreementAccepted, setUserAgreementAccepted] = useState(false);
  const [personalDataConsentAccepted, setPersonalDataConsentAccepted] =
    useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const versionsMatch =
    legalStatus?.userAgreementVersion ===
      LEGAL_DOCUMENTS.userAgreement.version &&
    legalStatus?.personalDataConsentVersion ===
      LEGAL_DOCUMENTS.personalDataConsent.version;

  const isBusy = isSubmitting || isLoggingOut;

  const canSubmit =
    Boolean(user) &&
    isSuccess &&
    !isFetching &&
    versionsMatch &&
    userAgreementAccepted &&
    personalDataConsentAccepted &&
    !isBusy;

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) return;

    setErrorMessage('');

    try {
      await acceptLegalDocuments({
        userAgreementAccepted,
        userAgreementVersion: LEGAL_DOCUMENTS.userAgreement.version,
        personalDataConsentAccepted,
        personalDataConsentVersion: LEGAL_DOCUMENTS.personalDataConsent.version,
      }).unwrap();

      dispatch(progressApi.util.invalidateTags(['Progress']));
      dispatch(
        testResultsApi.util.invalidateTags(['TestResult', 'BestResults'])
      );
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'status' in error &&
        error.status === 409
      ) {
        setUserAgreementAccepted(false);
        setPersonalDataConsentAccepted(false);
        setErrorMessage(
          'Документы обновились. Обновите страницу и ознакомьтесь с новой редакцией.'
        );
        return;
      }

      setErrorMessage(
        'Не удалось сохранить принятие документов. Попробуйте ещё раз.'
      );
    }
  };

  const handleLogout = async () => {
    if (isBusy) return;

    setIsLoggingOut(true);
    setErrorMessage('');

    try {
      await dispatch(logoutUser()).unwrap();
      navigate(AppRoute.MAIN, { replace: true });
    } catch {
      setErrorMessage('Не удалось выйти из аккаунта. Попробуйте ещё раз.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (
    user &&
    isSuccess &&
    !isFetching &&
    legalStatus?.acceptanceRequired === false
  ) {
    return <Navigate to={AppRoute.PROGRAM} replace />;
  }

  return (
    <>
      <SEO
        title="Принятие документов"
        description="Ознакомление с документами Flikky и подтверждение их принятия."
        canonicalUrl={AppRoute.LEGAL_ACCEPTANCE}
        robots="noindex, nofollow"
      />

      <SectionWrapper>
        <AuthWrapper>
          <AuthTitle level={1}>Принятие документов</AuthTitle>

          <Content>
            {!user ? (
              <>
                <p>Войдите в аккаунт, чтобы подтвердить принятие документов.</p>

                <Button
                  as={DefaultLink}
                  to={AppRoute.LOGIN}
                  buttonStyle="primary"
                >
                  Войти
                </Button>
              </>
            ) : (
              <>
                <p>
                  Для продолжения работы с аккаунтом ознакомьтесь с документами
                  и подтвердите их принятие.
                </p>

                {(isFetching || (!isSuccess && !isError)) && (
                  <p role="status">Проверяем статус документов…</p>
                )}

                {isError && !isFetching && (
                  <>
                    <ErrorText role="alert">
                      Не удалось проверить статус документов.
                    </ErrorText>

                    <Button
                      type="button"
                      buttonStyle="secondary"
                      onClick={() => void refetch()}
                    >
                      Повторить проверку
                    </Button>
                  </>
                )}

                {isSuccess && !isFetching && !versionsMatch && (
                  <>
                    <ErrorText role="alert">
                      Доступна новая редакция документов. Обновите страницу,
                      чтобы ознакомиться с ней.
                    </ErrorText>

                    <Button
                      type="button"
                      buttonStyle="secondary"
                      onClick={() => window.location.reload()}
                    >
                      Обновить страницу
                    </Button>
                  </>
                )}

                <AuthForm onSubmit={handleSubmit}>
                  <Choices
                    disabled={
                      !isSuccess || isFetching || !versionsMatch || isBusy
                    }
                    aria-label="Принятие документов"
                  >
                    <Checkbox
                      name="userAgreementAccepted"
                      checked={userAgreementAccepted}
                      onChange={(event) =>
                        setUserAgreementAccepted(event.target.checked)
                      }
                      label={
                        <>
                          Я подтверждаю, что мне исполнилось 14 лет, и принимаю
                          условия{' '}
                          <DocumentLink
                            to={AppRoute.USER_AGREEMENT}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Пользовательского соглашения
                          </DocumentLink>
                        </>
                      }
                    />

                    <Checkbox
                      name="personalDataConsentAccepted"
                      checked={personalDataConsentAccepted}
                      onChange={(event) =>
                        setPersonalDataConsentAccepted(event.target.checked)
                      }
                      label="Я даю согласие на обработку персональных данных"
                    />
                  </Choices>

                  <Button
                    type="submit"
                    buttonStyle="primary"
                    disabled={!canSubmit}
                  >
                    {isSubmitting ? 'Сохраняем…' : 'Принять и продолжить'}
                  </Button>
                </AuthForm>

                {errorMessage && (
                  <ErrorText role="alert">{errorMessage}</ErrorText>
                )}

                <Actions>
                  <Button
                    type="button"
                    buttonStyle="secondary"
                    disabled={isBusy}
                    onClick={handleLogout}
                  >
                    {isLoggingOut ? 'Выходим…' : 'Выйти из аккаунта'}
                  </Button>

                  <DocumentLink to={AppRoute.PROFILE}>
                    Перейти в профиль
                  </DocumentLink>
                </Actions>

                <p>Удалить аккаунт можно в настройках профиля.</p>
              </>
            )}
          </Content>
        </AuthWrapper>
      </SectionWrapper>
    </>
  );
}

export default LegalAcceptance;
