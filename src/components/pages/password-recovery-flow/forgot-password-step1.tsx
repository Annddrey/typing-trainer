import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { AuthForm } from '@/components/styled';
import Button from '@/components/ui/button/button';
import InputField from '@/components/ui/input-field/input-field';
import { forgotPassword, resetError } from '@/features/user/user-slice';
import { useEffect, useState } from 'react';

interface ForgotPasswordStep1Props {
  onSuccess: (_email: string) => void;
}

function ForgotPasswordStep1({ onSuccess }: ForgotPasswordStep1Props) {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const { isLoading, error } = useAppSelector((state) => state.user);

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
      />
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <Button type="submit" buttonStyle="primary" disabled={isLoading}>
        {isLoading ? 'Отправка...' : 'Отправить код'}
      </Button>
    </AuthForm>
  );
}

export default ForgotPasswordStep1;
