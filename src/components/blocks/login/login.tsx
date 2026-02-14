import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  ButtonsWrapper,
  ErrorText,
  FieldWrapper,
  Form,
  Label,
  LabelText,
  SignupButton,
  Title,
} from './styled';
import InputField from '@/components/ui/input-field/input-field';
import Button from '@/components/ui/button/button';
import { useUserContext } from '@/context/user-context/user-context';
import { useProgressContext } from '@/context/progress-context/progress-context';

interface errorType {
  emailError: string;
  passwordError: string;
}

function Login() {
  const formRef = useRef(null);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [errors, setErrors] = useState<errorType>({
    emailError: '',
    passwordError: '',
  });
  const { setUser } = useUserContext();
  const { loadUserProgress } = useProgressContext();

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

    setErrors(newErrors);
    return Object.values(newErrors).join('').length === 0;
  }, [emailInput, passwordInput]);

  const signUpHandler = useCallback(async () => {
    if (!validateForm) return;

    const dataRequest = {
      email: emailInput,
      password: passwordInput,
    };

    const response = await fetch('http://localhost:8080/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataRequest),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const user: User = await response.json();
    setUser(user);

    loadUserProgress(user.id);
  }, [emailInput, passwordInput, validateForm, setUser, loadUserProgress]);

  return (
    <Form
      ref={formRef}
      encType="application/json"
      onSubmit={(evt) => {
        evt.preventDefault();
        signUpHandler();
      }}
    >
      <Title>Вход</Title>
      <FieldWrapper>
        <Label>
          <LabelText>Почта:</LabelText>
          <InputField
            value={emailInput}
            type="email"
            required
            placeholder="abc@email.com"
            onChange={(evt) => {
              setEmailInput(evt.target.value);
              if (errors.emailError) {
                setErrors((prev) => ({ ...prev, emailError: '' }));
              }
            }}
          />
          {errors.emailError && <ErrorText>{errors.emailError}</ErrorText>}
        </Label>
        <Label>
          <LabelText>Пароль:</LabelText>
          <InputField
            value={passwordInput}
            type="password"
            required
            onChange={(evt) => {
              setPasswordInput(evt.target.value);
              if (errors.passwordError) {
                setErrors((prev) => ({ ...prev, passwordError: '' }));
              }
            }}
          />
          {errors.passwordError && (
            <ErrorText>{errors.passwordError}</ErrorText>
          )}
        </Label>
      </FieldWrapper>
      <ButtonsWrapper>
        <SignupButton>Регистрации</SignupButton>
        <Button type="submit" as="button" buttonStyle="primary">
          Вход
        </Button>
      </ButtonsWrapper>
    </Form>
  );
}

export default Login;
