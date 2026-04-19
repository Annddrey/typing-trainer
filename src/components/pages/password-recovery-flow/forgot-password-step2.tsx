import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { AuthForm } from '@/components/styled';
import Button from '@/components/ui/button/button';
import InputField from '@/components/ui/input-field/input-field';
import { resetError, resetPassword } from '@/features/user/user-slice';
import { useState } from 'react';
import { ButtonsWrapper } from '../registration/styled';

interface ForgotPasswordStep2Props {
  email: string;
  onSuccess: () => void;
  onBack: () => void;
}

function ForgotPasswordStep2({
  email,
  onSuccess,
  onBack,
}: ForgotPasswordStep2Props) {
  const dispatch = useAppDispatch();
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const { isLoading, error } = useAppSelector((state) => state.user);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await dispatch(resetPassword({ email, code, newPassword })).unwrap();
      onSuccess();
    } catch (err) {
      console.error('Не удалось сбросить пароль:', err);
    }
  };

  const handleBack = () => {
    dispatch(resetError());
    onBack();
  };

  return (
    <AuthForm
      onSubmit={(evt) => {
        evt.preventDefault();
        handleSubmit(evt);
      }}
    >
      <InputField
        name="emailCode"
        value={code}
        labelText="Код для подтверждения почты"
        type="text"
        inputmode="numeric"
        autocomplete="one-time-code"
        required
        height={36}
        pattern={'\\d{6}'}
        onChange={(evt) => setCode(evt.target.value)}
      />

      <InputField
        name="password"
        value={newPassword}
        labelText="Новый пароль"
        type="password"
        autocomplete="new-password"
        required
        height={36}
        onChange={(evt) => setNewPassword(evt.target.value)}
      />

      {error && <div style={{ color: 'red' }}>{error}</div>}

      <ButtonsWrapper>
        <Button type="button" buttonStyle="secondary" onClick={handleBack}>
          Назад
        </Button>

        <Button type="submit" buttonStyle="primary">
          {isLoading ? 'Сохранение...' : 'Сменить пароль'}
        </Button>
      </ButtonsWrapper>
    </AuthForm>
  );
}

export default ForgotPasswordStep2;
