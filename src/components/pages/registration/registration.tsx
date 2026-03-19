import React, { useEffect, useMemo, useRef, useState } from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import InputField from '@/components/ui/input-field/input-field';
import Button from '@/components/ui/button/button';
import Alert from '@/components/ui/alert/alert';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import {
  confirmRegistration,
  requestVerification,
  resetError,
} from '@/features/user/user-slice';
import { validationForm } from './utils';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';
import { selectLocalProgress } from '@/features/progress/progress-selectors';
import {
  AlertWrapper,
  ButtonsWrapper,
  CodeTimer,
  SectionInner,
  StyledForm,
  StyledTitle,
} from './styled';

function Registration() {
  const dispatch = useAppDispatch();
  const progress = useAppSelector(selectLocalProgress);
  const { user, isVerificationSent, error } = useAppSelector(
    (state) => state.user
  );
  const [isSending, setIsSending] = useState(false);
  const [isAlert, setAlert] = useState(false);
  const alertTimerRef = useRef<number>(null);
  const [touched, setTouched] = useState({
    username: false,
    email: false,
    password: false,
    repeatPassword: false,
  });
  const [formFields, setFormFields] = useState({
    username: '',
    email: '',
    password: '',
    repeatPassword: '',
    code: '',
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate(AppRoute.PROGRAM);
    }
  }, [user, navigate]);

  useEffect(() => {
    return () => {
      if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
    };
  }, []);

  const handleSetAlert = () => {
    setAlert(true);

    if (alertTimerRef.current) clearTimeout(alertTimerRef.current);

    alertTimerRef.current = window.setTimeout(() => {
      setAlert(false);
    }, 10000);
  };

  const validateForm = useMemo(() => validationForm(formFields), [formFields]);

  const isValidForm = useMemo(() => {
    return Object.values(validateForm).every((value) => value === '');
  }, [validateForm]);

  const handleBlur = (
    field: 'username' | 'email' | 'password' | 'repeatPassword'
  ) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSendCode = async () => {
    setIsSending(true);
    try {
      const resultAction = await dispatch(
        requestVerification({
          username: formFields.username,
          email: formFields.email,
          passwordOne: formFields.password,
        })
      );

      if (requestVerification.fulfilled.match(resultAction)) {
        handleSetAlert();
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleConfirm = () => {
    dispatch(
      confirmRegistration({
        email: formFields.email,
        code: formFields.code,
        localProgress: {
          progress: progress,
        },
      })
    );
  };

  return user === null ? (
    <SectionWrapper>
      <SectionInner>
        <AlertWrapper>
          <Alert role="status" isOff={!isAlert}>
            Код отправлен на ваш email. Проверьте почту (включая папку «Спам»).
          </Alert>
        </AlertWrapper>

        <StyledTitle>Регистрация</StyledTitle>
        <StyledForm
          onSubmit={(evt) => {
            evt.preventDefault();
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
            onBlur={() => handleBlur('username')}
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
            onBlur={() => handleBlur('email')}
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
            onBlur={() => handleBlur('password')}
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
            onBlur={() => handleBlur('repeatPassword')}
            autocomplete="new-password"
            errorText={
              touched.repeatPassword ? validateForm.repeatPassword : undefined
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

          <ButtonsWrapper>
            <CodeTimer>01:59</CodeTimer>
            <Button
              onClick={() => {
                if (isValidForm) handleSendCode();
              }}
              type="button"
              buttonStyle="secondary"
              disabled={!isValidForm || isVerificationSent || isSending}
            >
              {!isSending ? 'Отправить код' : 'Отправка...'}
            </Button>

            <Button
              type="submit"
              buttonStyle="primary"
              disabled={!isVerificationSent}
            >
              Зарегистрироваться
            </Button>
          </ButtonsWrapper>
        </StyledForm>
      </SectionInner>
    </SectionWrapper>
  ) : (
    <p>Вы уже вошли в систему</p>
  );
}

export default Registration;
