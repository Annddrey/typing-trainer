import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { AuthForm } from '@/components/styled';
import Button from '@/components/ui/button/button';
import InputField from '@/components/ui/input-field/input-field';
import { forgotPassword, resetError } from '@/features/user/user-slice';
import { handleBlur } from '@/utils/helpers';
import { useEffect, useMemo, useState } from 'react';
import { AlignmentWrapper } from './styled';

interface ForgotPasswordStep1Props {
  onSuccess: (_email: string) => void;
}

function ForgotPasswordStep1({ onSuccess }: ForgotPasswordStep1Props) {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const { isLoading, error } = useAppSelector((state) => state.user);
  const [touched, setTouched] = useState({ email: false });

  useEffect(() => {
    dispatch(resetError());
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await dispatch(forgotPassword({ email })).unwrap();
      onSuccess(email);
    } catch (err) {
      console.error('Не удалось отправить код:', err);
    }
  };

  const validateForm = useMemo(() => {
    const newErrors = {
      emailError: '',
    };

    if (!email) {
      newErrors.emailError = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.emailError = 'Некорректный email';
    }

    return newErrors;
  }, [email]);

  return (
    <AuthForm
      onSubmit={(evt) => {
        evt.preventDefault();
        handleSubmit(evt);
      }}
    >
      <InputField
        name="email"
        value={email}
        labelText="Ваша почта"
        type="email"
        placeholder="abc@email.com"
        required
        height={36}
        onChange={(evt) => setEmail(evt.target.value)}
        onBlur={() => handleBlur(setTouched, 'email')}
        errorText={touched.email ? validateForm.emailError : undefined}
      />
      {error && <div style={{ color: 'red' }}>{error}</div>}

      <AlignmentWrapper>
        <Button
          type="submit"
          buttonStyle="primary"
          disabled={isLoading || validateForm.emailError !== ''}
        >
          {isLoading ? 'Отправка...' : 'Отправить код'}
        </Button>
      </AlignmentWrapper>
    </AuthForm>
  );
}

export default ForgotPasswordStep1;
