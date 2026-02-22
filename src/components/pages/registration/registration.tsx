import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import InputField from '@/components/ui/input-field/input-field';
import Button from '@/components/ui/button/button';
import { useUserContext } from '@/context/user-context/user-context';
import { useProgressContext } from '@/context/progress-context/progress-context';
import {
  AlertWrapper,
  ButtonsWrapper,
  CodeTimer,
  SectionInner,
  StyledForm,
  StyledTitle,
} from './styled';
import Alert from '@/components/ui/alert/alert';

function Registration() {
  const { loadUserProgress } = useProgressContext();
  const { user, setUser } = useUserContext();
  const [isSentCode, setSentCode] = useState(false);
  const [isAlert, setAlert] = useState(false);
  const [isSending, setSending] = useState(false);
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
    passwordOne: '',
    passwordTwo: '',
    code: '',
  });

  useEffect(() => {
    return () => {
      if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
    };
  }, []);

  const handleSetAlert = useCallback(() => {
    setAlert(true);

    if (alertTimerRef.current) clearTimeout(alertTimerRef.current);

    alertTimerRef.current = window.setTimeout(() => {
      setAlert(false);
    }, 10000);
  }, [setAlert]);

  const validateForm = useMemo(() => {
    const newErrors = {
      username: '',
      email: '',
      password: '',
      repeatPassword: '',
    };

    if (formFields.username.length === 0)
      newErrors.username = 'Логин обязателен';
    else if (formFields.username.length < 3)
      newErrors.username = 'Логин минимум 3 символа';

    if (!formFields.email) newErrors.email = 'Email обязателен';
    else if (!/\S+@\S+\.\S+/.test(formFields.email))
      newErrors.email = 'Некорректный email';

    if (!formFields.passwordOne) newErrors.password = 'Пароль обязателен';
    else if (formFields.passwordOne.length < 6)
      newErrors.password = 'Пароль минимум 6 символов';

    if (formFields.passwordOne !== formFields.passwordTwo)
      newErrors.repeatPassword = 'Пароли должны совпадать';

    return newErrors;
  }, [
    formFields.username,
    formFields.email,
    formFields.passwordOne,
    formFields.passwordTwo,
  ]);

  const isValidForm = useMemo(() => {
    return Object.values(validateForm).every((value) => value === '');
  }, [validateForm]);

  const handleBlur = (
    field: 'username' | 'email' | 'password' | 'repeatPassword'
  ) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSendCode = useCallback(async () => {
    const requestBody = {
      username: formFields.username,
      email: formFields.email,
      password: formFields.passwordOne,
    };

    setSending(true);

    const response = await fetch(
      'http://localhost:8080/api/users/register/verification',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      console.warn('verification status: ' + response.status);
      setSending(false);
      return;
    } else {
      setSentCode(true);
      setSending(false);
      handleSetAlert();
    }
  }, [
    formFields.username,
    formFields.email,
    formFields.passwordOne,
    handleSetAlert,
  ]);

  const handleRegister = useCallback(async () => {
    if (!isValidForm) return;

    const requestBody = {
      email: formFields.email,
      code: formFields.code,
    };

    const response = await fetch('/api/users/register/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      console.warn('verification status: ' + response.status);
      return;
    }

    const data: User = await response.json();
    setUser(data);
    loadUserProgress();
  }, [
    formFields.email,
    formFields.code,
    setUser,
    loadUserProgress,
    isValidForm,
  ]);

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
            handleRegister();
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
            disabled={isSentCode}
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
            disabled={isSentCode}
          />

          <InputField
            name="password"
            value={formFields.passwordOne}
            labelText="Пароль"
            type="password"
            required
            height={36}
            onChange={(evt) =>
              setFormFields({
                ...formFields,
                passwordOne: evt.target.value,
              })
            }
            onBlur={() => handleBlur('password')}
            autocomplete="new-password"
            errorText={touched.password ? validateForm.password : undefined}
            disabled={isSentCode}
          />

          <InputField
            name="repeatPassword"
            value={formFields.passwordTwo}
            labelText="Пароль"
            type="password"
            required
            height={36}
            onChange={(evt) =>
              setFormFields({
                ...formFields,
                passwordTwo: evt.target.value,
              })
            }
            onBlur={() => handleBlur('repeatPassword')}
            autocomplete="new-password"
            errorText={
              touched.repeatPassword ? validateForm.repeatPassword : undefined
            }
            disabled={isSentCode}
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
            onChange={(evt) =>
              setFormFields({ ...formFields, code: evt.target.value })
            }
            pattern={'\\d{6}'}
            disabled={!isSentCode}
          />

          <ButtonsWrapper>
            <CodeTimer>01:59</CodeTimer>
            <Button
              onClick={() => {
                if (isValidForm) handleSendCode();
              }}
              type="button"
              buttonStyle="secondary"
              disabled={!isValidForm || isSentCode || isSending}
            >
              {!isSending ? 'Отправить код' : 'Отправка...'}
            </Button>

            <Button type="submit" buttonStyle="primary" disabled={!isSentCode}>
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
