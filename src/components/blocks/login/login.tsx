import React, { useCallback, useMemo, useState } from 'react';
import InputField from '@/components/ui/input-field/input-field';
import Button from '@/components/ui/button/button';
import { DefaultLink } from '@/components/styled';
import { AppRoute } from '@/consts';
import { useAppDispatch } from '@/components/app/hooks';
import {
  ButtonsWrapper,
  FieldWrapper,
  Form,
  SignupButton,
  LoginTitle,
} from './styled';
import { loginUser, logoutUser } from '@/features/user/user-slice';

function Login() {
  const dispatch = useAppDispatch();
  const [touched, setTouched] = useState({ email: false, password: false });
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const handleBlur = (field: 'email' | 'password') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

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

  const signUpHandler = useCallback(() => {
    if (validateForm.emailError || validateForm.passwordError) return;

    const dataRequest = {
      email: emailInput,
      password: passwordInput,
    };

    dispatch(loginUser(dataRequest));
  }, [emailInput, passwordInput, validateForm, dispatch]);

  return (
    <Form
      encType="application/json"
      onSubmit={(evt) => {
        evt.preventDefault();
        signUpHandler();
      }}
    >
      <LoginTitle>Вход</LoginTitle>

      <FieldWrapper>
        <InputField
          value={emailInput}
          labelText="Почта"
          type="email"
          required
          placeholder="abc@email.com"
          onChange={(evt) => {
            setEmailInput(evt.target.value);
          }}
          onBlur={() => handleBlur('email')}
          errorText={touched.email ? validateForm.emailError : undefined}
        />

        <InputField
          value={passwordInput}
          labelText="Пароль"
          type="password"
          required
          onChange={(evt) => {
            setPasswordInput(evt.target.value);
          }}
          onBlur={() => handleBlur('password')}
          errorText={touched.password ? validateForm.passwordError : undefined}
        />
      </FieldWrapper>

      <ButtonsWrapper>
        <SignupButton as={DefaultLink} to={AppRoute.REGISTRATION}>
          Регистрация
        </SignupButton>

        <Button type="submit" as="button" buttonStyle="primary">
          Вход
        </Button>
      </ButtonsWrapper>
      <Button
        type="button"
        as="button"
        buttonStyle="primary"
        onClick={() => dispatch(logoutUser())}
      >
        Выход
      </Button>
    </Form>
  );
}

export default Login;
