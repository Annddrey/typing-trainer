import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import InputField from '@/components/ui/input-field/input-field';
import Button from '@/components/ui/button/button';
import Alert from '@/components/ui/alert/alert';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { validationForm } from './utils';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';
import { selectLocalProgress } from '@/features/progress/progress-selectors';
import { handleBlur, setTimedState } from '@/utils/helpers';
import Checkbox from '@/components/ui/checkbox/checkbox';
import Popup from '@/components/ui/popup/popup';
import { usePopupController } from '@/utils/hooks';
import SelectProgress from '@/components/blocks/select-progress/select-progress';
import { useResolveProgressMutation } from '@/features/progress/progress-api';
import { clearLocalProgress } from '@/features/progress/progress-slice';
import {
  confirmRegistration,
  requestVerification,
  resetError,
} from '@/features/user/user-slice';
import { AuthForm, AuthTitle, AuthWrapper } from '@/components/styled';
import {
  AlertWrapper,
  ButtonsWrapper,
  ErrorText,
  ErrorWrapper,
  StyledLink,
} from './styled';
import Timer from '@/components/ui/timer/timer';
import SEO from '@/components/SEO';

function Registration() {
  const dispatch = useAppDispatch();
  const localProgress = useAppSelector(selectLocalProgress);
  const [resolveProgress] = useResolveProgressMutation();
  const { user, isVerificationSent, error } = useAppSelector(
    (state) => state.user
  );
  const [isSaveProgress, setIsSaveProgress] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isAlert, setAlert] = useState(false);
  const [isErrorAlert, setIsErrorAlert] = useState(false);
  const [alertText, setAlerText] = useState('');
  const [isSendingAllow, setIsSendingAllow] = useState(true);
  const alertTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const codeSendingTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const [formFields, setFormFields] = useState({
    username: '',
    email: '',
    password: '',
    repeatPassword: '',
    code: '',
    isAgreement: false,
  });

  const [touched, setTouched] = useState({
    username: false,
    email: false,
    password: false,
    repeatPassword: false,
    isAgreement: false,
  });

  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
    };
  }, []);

  const handleSetAlert = (
    text: string,
    delayMs: number,
    isError: boolean = false
  ) => {
    setAlerText(text);
    setIsErrorAlert(isError);
    alertTimerRef.current = setTimedState(
      setAlert,
      true,
      false,
      delayMs,
      alertTimerRef.current
    );
  };

  const validateForm = useMemo(() => validationForm(formFields), [formFields]);

  const isValidForm = useMemo(() => {
    return Object.values(validateForm).every((value) => value === '');
  }, [validateForm]);

  const handleSendCode = async () => {
    setIsSending(true);
    try {
      await dispatch(
        requestVerification({
          username: formFields.username,
          email: formFields.email,
          passwordOne: formFields.password,
        })
      ).unwrap();
      setIsSendingAllow(false);
      handleSetAlert(
        'Код отправлен на ваш email. Проверьте почту (включая папку «Спам»).',
        10000
      );
    } catch (error) {
      handleSetAlert(String(error), 10000, true);
    } finally {
      setIsSending(false);
    }
  };

  const selectProgressPopupRef = useRef(null);

  const [isSelectProgressPopup, setIsSelectProgressPopup] = usePopupController({
    popup: selectProgressPopupRef.current,
  });

  const handleConfirm = async () => {
    const data = {
      email: formFields.email,
      code: formFields.code,
      localProgress: {
        progress: isSaveProgress ? localProgress : [],
      },
    };

    try {
      const result = await dispatch(confirmRegistration(data)).unwrap();

      const { resultType, hasRemoteProgress } = result;

      if (
        resultType === 'RESTORED' &&
        hasRemoteProgress &&
        localProgress.length > 0
      ) {
        setIsSelectProgressPopup(true);
      } else if (
        resultType === 'RESTORED' &&
        !hasRemoteProgress &&
        localProgress.length > 0 &&
        isSaveProgress
      ) {
        try {
          await resolveProgress({
            strategy: 'USE_LOCAL',
            localProgress: { progress: localProgress },
          }).unwrap();

          dispatch(clearLocalProgress());
          navigate(AppRoute.PROGRAM, { replace: true });
        } catch (error) {
          handleSetAlert(String(error), 10000, true);
        }
      } else if (resultType === 'RESTORED') {
        navigate(AppRoute.PROGRAM, { replace: true });
      } else if (resultType === 'REGISTERED') {
        navigate(AppRoute.PROGRAM, { replace: true });
      }
    } catch (error) {
      handleSetAlert(String(error), 10000, true);
    }
  };

  const onTimerComplete = useCallback(() => {
    setIsSendingAllow(true);
  }, []);

  return (
    <>
      <SEO
        title="Регистрация"
        description="Создайте аккаунт Flikky и начните отслеживать свою скорость и точность печати."
        canonicalUrl={AppRoute.REGISTRATION}
        robots="noindex, nofollow"
      />

      <SectionWrapper>
        {user ? null : (
          <AuthWrapper>
            <AlertWrapper>
              <Alert role="status" isOff={!isAlert} isError={isErrorAlert}>
                {alertText}
              </Alert>
            </AlertWrapper>

            <AuthTitle level={1}>Регистрация</AuthTitle>
            <AuthForm
              onSubmit={(evt) => {
                evt.preventDefault();
                if (isValidForm && formFields.isAgreement && isVerificationSent)
                  handleConfirm();
              }}
            >
              <InputField
                name="username"
                value={formFields.username}
                labelText="Логин"
                placeholder="login123"
                required
                height={36}
                onChange={(evt) =>
                  setFormFields({ ...formFields, username: evt.target.value })
                }
                onBlur={() => handleBlur(setTouched, 'username')}
                autocomplete="username"
                errorText={touched.username ? validateForm.username : undefined}
                disabled={isVerificationSent}
              />

              <InputField
                name="email"
                value={formFields.email}
                labelText="Почта"
                type="email"
                placeholder="abc@email.com"
                required
                height={36}
                onChange={(evt) =>
                  setFormFields({ ...formFields, email: evt.target.value })
                }
                onBlur={() => handleBlur(setTouched, 'email')}
                autocomplete="email"
                errorText={touched.email ? validateForm.email : undefined}
                disabled={isVerificationSent}
              />

              <InputField
                name="password"
                value={formFields.password}
                labelText="Пароль"
                type="password"
                required
                height={36}
                onChange={(evt) =>
                  setFormFields({
                    ...formFields,
                    password: evt.target.value,
                  })
                }
                onBlur={() => handleBlur(setTouched, 'password')}
                autocomplete="new-password"
                errorText={touched.password ? validateForm.password : undefined}
                disabled={isVerificationSent}
              />

              <InputField
                name="repeatPassword"
                value={formFields.repeatPassword}
                labelText="Пароль"
                type="password"
                required
                height={36}
                onChange={(evt) =>
                  setFormFields({
                    ...formFields,
                    repeatPassword: evt.target.value,
                  })
                }
                onBlur={() => handleBlur(setTouched, 'repeatPassword')}
                autocomplete="new-password"
                errorText={
                  touched.repeatPassword
                    ? validateForm.repeatPassword
                    : undefined
                }
                disabled={isVerificationSent}
              />

              <InputField
                name="emailCode"
                value={formFields.code}
                labelText="Код для подтверждения почты"
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                required
                height={36}
                onChange={(evt) => {
                  setFormFields({ ...formFields, code: evt.target.value });
                  if (error) dispatch(resetError());
                }}
                pattern={'\\d{6}'}
                disabled={!isVerificationSent || isSending}
              />

              {localProgress.length ? (
                <ErrorWrapper>
                  <Checkbox
                    label="Сохранить локальный прогресс"
                    name="progress"
                    checked={isSaveProgress}
                    onChange={() => {
                      setIsSaveProgress(!isSaveProgress);
                    }}
                  />
                </ErrorWrapper>
              ) : null}

              <ErrorWrapper>
                {touched.isAgreement && validateForm.isAgreement ? (
                  <ErrorText>{validateForm.isAgreement}</ErrorText>
                ) : null}
                <Checkbox
                  label={
                    <>
                      Я принимаю условия{' '}
                      <StyledLink
                        target="_blank"
                        rel="noopener"
                        to={AppRoute.USER_AGREEMENT}
                      >
                        Пользовательского соглашения
                      </StyledLink>{' '}
                      и{' '}
                      <StyledLink
                        target="_blank"
                        rel="noopener"
                        to={AppRoute.PRIVACY_POLICY}
                      >
                        Политики конфиденциальности
                      </StyledLink>
                    </>
                  }
                  name="agreement"
                  checked={formFields.isAgreement}
                  onChange={() => {
                    setFormFields({
                      ...formFields,
                      isAgreement: !formFields.isAgreement,
                    });
                    if (error) dispatch(resetError());
                  }}
                  onBlur={() => handleBlur(setTouched, 'isAgreement')}
                />
              </ErrorWrapper>

              <ButtonsWrapper>
                <div>
                  {!isSendingAllow && (
                    <Timer
                      timerText="отправить повторно "
                      timeSec={60}
                      onComplete={onTimerComplete}
                    />
                  )}
                  <Button
                    onClick={() => {
                      if (isValidForm) handleSendCode();
                    }}
                    type="button"
                    buttonStyle="secondary"
                    disabled={
                      !isValidForm || !isSendingAllow || !formFields.isAgreement
                    }
                  >
                    {!isSending ? 'Отправить код' : 'Отправка...'}
                  </Button>
                </div>

                <Button
                  type="submit"
                  buttonStyle="primary"
                  disabled={!isVerificationSent || !formFields.isAgreement}
                >
                  Зарегистрироваться
                </Button>
              </ButtonsWrapper>
            </AuthForm>
          </AuthWrapper>
        )}
        <Popup isActive={isSelectProgressPopup} ref={selectProgressPopupRef}>
          <SelectProgress
            onSelectStrategy={() => {
              setIsSelectProgressPopup(false);
              navigate(AppRoute.PROGRAM, { replace: true });
            }}
          />
        </Popup>
      </SectionWrapper>
    </>
  );
}

export default Registration;
