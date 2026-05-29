import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '@/components/ui/input-field/input-field';
import Button from '@/components/ui/button/button';
import { AppRoute } from '@/consts';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { handleBlur } from '@/utils/helpers';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { loginUser, resetError } from '@/features/user/user-slice';
import {
  AuthForm,
  AuthTitle,
  AuthWrapper,
  DefaultLink,
} from '@/components/styled';
import { AlertWrapper, ButtonsWrapper, SignupButton } from './styled';
import SEO from '@/components/SEO';
import Alert from '@/components/ui/alert/alert';
import { useAletr } from '@/utils/hooks';

function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [touched, setTouched] = useState({ email: false, password: false });
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const { user } = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(resetError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigate(AppRoute.PROFILE, { replace: true });
    }
  }, [user, navigate]);

  const { isAlert, alertText, isErrorAlert, handleSetAlert } = useAletr();

  const validateForm = useMemo(() => {
    const newErrors = {
      emailError: '',
      passwordError: '',
    };

    if (!emailInput) {
      newErrors.emailError = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(emailInput)) {
      newErrors.emailError = 'Некорректный email';
    }

    if (!passwordInput) {
      newErrors.passwordError = 'Пароль обязателен';
    } else if (passwordInput.length < 6) {
      newErrors.passwordError = 'Пароль минимум 6 символов';
    }
    return newErrors;
  }, [emailInput, passwordInput]);

  const signUpHandler = useCallback(async () => {
    if (validateForm.emailError || validateForm.passwordError) return;

    const dataRequest = {
      email: emailInput,
      password: passwordInput,
    };

    try {
      await dispatch(loginUser(dataRequest)).unwrap();
    } catch (error) {
      handleSetAlert(String(error), 10000, true);
    }
  }, [emailInput, passwordInput, validateForm, dispatch]);

  return (
    <>
      <SEO
        title="Вход"
        description="Войдите в аккаунт Flikky, чтобы отслеживать прогресс и статистику тренировок."
        canonicalUrl={AppRoute.LOGIN}
        robots="noindex, nofollow"
      />

      <SectionWrapper>
        <AuthWrapper>
          <AlertWrapper>
            <Alert role="status" isOff={!isAlert} isError={isErrorAlert}>
              {alertText}
            </Alert>
          </AlertWrapper>

          <AuthTitle level={1}>Вход</AuthTitle>
          <AuthForm
            onSubmit={(evt) => {
              evt.preventDefault();
              signUpHandler();
            }}
          >
            <InputField
              value={emailInput}
              labelText="Почта"
              type="email"
              required
              placeholder="abc@email.com"
              height={36}
              onChange={(evt) => {
                setEmailInput(evt.target.value);
              }}
              onBlur={() => handleBlur(setTouched, 'email')}
              errorText={touched.email ? validateForm.emailError : undefined}
            />

            <InputField
              value={passwordInput}
              labelText="Пароль"
              type="password"
              required
              height={36}
              onChange={(evt) => {
                setPasswordInput(evt.target.value);
              }}
              onBlur={() => handleBlur(setTouched, 'password')}
              errorText={
                touched.password ? validateForm.passwordError : undefined
              }
            />
            <ButtonsWrapper>
              <Button
                as={DefaultLink}
                to={AppRoute.REGISTRATION}
                buttonStyle="secondary"
              >
                Зарегистрироваться
              </Button>

              <Button type="submit" as="button" buttonStyle="primary">
                Войти
              </Button>
            </ButtonsWrapper>
          </AuthForm>

          <SignupButton as={DefaultLink} to={AppRoute.PASSWORD}>
            Забыл пароль
          </SignupButton>
        </AuthWrapper>
      </SectionWrapper>
    </>
  );
}

export default Login;
