import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { AppRoute, LEGAL_DOCUMENTS } from '@/consts';
import Popup from '@/components/ui/popup/popup';
import Checkbox from '@/components/ui/checkbox/checkbox';
import Button from '@/components/ui/button/button';
import {
  useAcceptLegalDocumentsMutation,
  useGetLegalStatusQuery,
} from '@/features/legal/legal-api';
import { progressApi } from '@/features/progress/progress-api';
import { testResultsApi } from '@/features/test-results/test-results-api';
import {
  Actions,
  Choices,
  Content,
  Description,
  DocumentLink,
  ErrorText,
  Form,
  Heading,
} from './styled';
import { useLocation, useNavigate } from 'react-router-dom';
import { closeLegalAcceptancePopup } from '@/features/legal/legal-slice';
import {
  selectProgram,
  setCurrentExerciseId,
} from '@/features/programs/program-slice';

interface LegalAcceptanceFormProps {
  titleId: string;
  onClose: () => void;
  onAccepted: () => void;
}

function getErrorStatus(error: unknown) {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    return error.status;
  }

  return undefined;
}

function LegalAcceptanceForm({
  titleId,
  onClose,
  onAccepted,
}: LegalAcceptanceFormProps) {
  const dispatch = useAppDispatch();

  const {
    data: legalStatus,
    isSuccess,
    isFetching,
    isError,
    refetch,
  } = useGetLegalStatusQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [acceptLegalDocuments] = useAcceptLegalDocumentsMutation();

  const [userAgreementAccepted, setUserAgreementAccepted] = useState(false);
  const [personalDataConsentAccepted, setPersonalDataConsentAccepted] =
    useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [versionConflict, setVersionConflict] = useState(false);

  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  const versionsMatch =
    legalStatus?.userAgreementVersion ===
      LEGAL_DOCUMENTS.userAgreement.version &&
    legalStatus?.personalDataConsentVersion ===
      LEGAL_DOCUMENTS.personalDataConsent.version;

  const requiresReload =
    versionConflict || (isSuccess && !isFetching && !versionsMatch);

  const formDisabled =
    isSubmitting || isFetching || !isSuccess || requiresReload;

  const canSubmit =
    !formDisabled && userAgreementAccepted && personalDataConsentAccepted;

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await acceptLegalDocuments({
        userAgreementAccepted,
        userAgreementVersion: LEGAL_DOCUMENTS.userAgreement.version,
        personalDataConsentAccepted,
        personalDataConsentVersion: LEGAL_DOCUMENTS.personalDataConsent.version,
      }).unwrap();

      if (!isMounted.current) return;

      const updatedStatus = await refetch().unwrap();

      if (!isMounted.current) return;

      if (updatedStatus.acceptanceRequired) {
        setErrorMessage(
          'Сервер всё ещё требует принятия документов. Проверьте их актуальность и попробуйте ещё раз.'
        );
        return;
      }
    } catch (error) {
      if (!isMounted.current) return;

      const status = getErrorStatus(error);

      if (status === 409) {
        setVersionConflict(true);
        setUserAgreementAccepted(false);
        setPersonalDataConsentAccepted(false);
      } else if (status === 401) {
        setErrorMessage(
          'Сессия завершилась. Закройте окно и войдите в аккаунт заново.'
        );
      } else {
        setErrorMessage(
          'Не удалось завершить подтверждение согласий. Попробуйте ещё раз.'
        );
      }

      return;
    } finally {
      if (isMounted.current) {
        setIsSubmitting(false);
      }
    }

    dispatch(progressApi.util.invalidateTags(['Progress']));
    dispatch(testResultsApi.util.invalidateTags(['TestResult', 'BestResults']));

    onAccepted();
  }

  return (
    <Content>
      <Heading id={titleId}>Условия использования Flikky</Heading>

      <Description>
        Чтобы продолжить работу с аккаунтом, ознакомьтесь с документами и
        подтвердите согласие.
      </Description>

      {isFetching && (
        <Description role="status">
          Проверяем актуальность документов…
        </Description>
      )}

      {isError && !isFetching && (
        <>
          <ErrorText role="alert">
            Не удалось загрузить статус принятия документов.
          </ErrorText>

          <Button
            type="button"
            buttonStyle="secondary"
            disabled={isSubmitting}
            onClick={() => void refetch()}
          >
            Повторить проверку
          </Button>
        </>
      )}

      {requiresReload && (
        <>
          <ErrorText role="alert">
            Документы обновились. Обновите страницу и ознакомьтесь с новой
            редакцией.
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

      <Form onSubmit={handleSubmit} aria-busy={isSubmitting}>
        <Choices disabled={formDisabled}>
          <Checkbox
            name="userAgreementAccepted"
            checked={userAgreementAccepted}
            onChange={(event) => setUserAgreementAccepted(event.target.checked)}
            label={
              <>
                Мне исполнилось 14 лет, и я принимаю условия{' '}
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

        {errorMessage && <ErrorText role="alert">{errorMessage}</ErrorText>}

        <Actions>
          <Button type="submit" buttonStyle="primary" disabled={!canSubmit}>
            {isSubmitting ? 'Подтверждаем…' : 'Принять и продолжить'}
          </Button>

          <Button type="button" buttonStyle="secondary" onClick={onClose}>
            Закрыть
          </Button>
        </Actions>
      </Form>

      <DocumentLink
        to={AppRoute.PRIVACY_POLICY}
        target="_blank"
        rel="noopener noreferrer"
      >
        Политика конфиденциальности
      </DocumentLink>
    </Content>
  );
}

function LegalAcceptancePopup() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const user = useAppSelector((state) => state.user.user);

  const { isAcceptancePopupOpen, pendingExercise } = useAppSelector(
    (state) => state.legal
  );

  const popupRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const { pathname } = useLocation();

  const isLegalDocumentPage =
    pathname === AppRoute.USER_AGREEMENT ||
    pathname === AppRoute.PRIVACY_POLICY;

  const isOpen = Boolean(user) && isAcceptancePopupOpen && !isLegalDocumentPage;

  const closePopup = useCallback(() => {
    dispatch(closeLegalAcceptancePopup());
  }, [dispatch]);

  const handleAccepted = useCallback(() => {
    const exercise = pendingExercise;

    closePopup();

    if (!exercise) return;

    dispatch(selectProgram(exercise.programId));
    dispatch(setCurrentExerciseId(exercise.exerciseId));

    navigate(AppRoute.EXERCISE);
  }, [pendingExercise, closePopup, dispatch, navigate]);

  useEffect(() => {
    if (isAcceptancePopupOpen && !user) {
      closePopup();
    }
  }, [isAcceptancePopupOpen, user, closePopup]);

  useEffect(() => {
    const dialog = popupRef.current;

    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      closePopup();
    };

    dialog.addEventListener('cancel', handleCancel);

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen, closePopup]);

  return (
    <Popup
      ref={popupRef}
      isActive={isOpen}
      ariaLabelledby={titleId}
      onClickClose={closePopup}
    >
      {isOpen && user && (
        <LegalAcceptanceForm
          key={user.email}
          titleId={titleId}
          onClose={closePopup}
          onAccepted={handleAccepted}
        />
      )}
    </Popup>
  );
}

export default LegalAcceptancePopup;
