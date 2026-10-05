import { VisuallyHiddenText } from '@/components/styled';
import { ButtonsWrapper, Form } from './styled';
import InputField from '@/components/ui/input-field/input-field';
import { useEffect, useMemo, useState } from 'react';
import { handleBlur } from '@/utils/helpers';
import Button from '@/components/ui/button/button';
import { useAppDispatch } from '@/app/hooks';
import { useTheme } from 'styled-components';
import DeletionConfirmationStep from './deletion-сonfirmation-step';
import { updateUsername } from '@/features/user/user-slice';

interface ProfileEditorProps {
  onUpdateUsername?: () => void;
  onDeleteAccoutn?: () => void;
  isOpen?: boolean;
}

function ProfileEditor({
  isOpen = false,
  onUpdateUsername,
  onDeleteAccoutn,
}: ProfileEditorProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const [step, setStep] = useState<1 | 2>(1);
  const [usernameInput, setUsernameInput] = useState('');
  const [touched, setTouched] = useState({ username: false });

  useEffect(() => {
    if (isOpen) {
      setUsernameInput('');
      setTouched({ username: false });
    } else {
      setStep(1);
    }
  }, [isOpen]);

  const validateForm = useMemo(() => {
    const newErrors = {
      usernameError: '',
    };

    if (usernameInput.length === 0) newErrors.usernameError = 'Введите имя';
    else if (usernameInput.length < 3)
      newErrors.usernameError = 'Логин минимум 3 символа';
    else if (!/^[\p{L}0-9._-]+$/u.test(usernameInput))
      newErrors.usernameError =
        'Используйте только буквы, цифры и символы . _ -';

    return newErrors;
  }, [usernameInput]);

  const handleSubmit = async () => {
    if (validateForm.usernameError) return;

    const dataRequest = {
      username: usernameInput,
    };

    try {
      await dispatch(updateUsername(dataRequest)).unwrap();
      onUpdateUsername?.();
    } catch {
      console.error('username change error');
    }
  };

  return (
    <>
      {step === 1 && (
        <Form
          onSubmit={(evt) => {
            evt.preventDefault();
            handleSubmit();
          }}
        >
          <VisuallyHiddenText as="h2">
            Редактирование профиля
          </VisuallyHiddenText>

          <InputField
            value={usernameInput}
            labelText="Логин"
            type="text"
            required
            onChange={(evt) => {
              setUsernameInput(evt.target.value);
            }}
            onBlur={() => handleBlur(setTouched, 'username')}
            errorText={
              touched.username ? validateForm.usernameError : undefined
            }
          />

          <ButtonsWrapper>
            <Button
              type={'button'}
              style={{
                backgroundColor: theme.colors.error,
              }}
              onClick={() => setStep(2)}
              as="button"
              buttonStyle="primary"
            >
              Удалить аккаунт
            </Button>
            <Button type="submit" as="button" buttonStyle="primary">
              Сохранить
            </Button>
          </ButtonsWrapper>
        </Form>
      )}

      {step === 2 && (
        <DeletionConfirmationStep
          onBack={() => {
            setStep(1);
            setTouched({ username: false });
          }}
          onSuccess={() => {
            onDeleteAccoutn?.();
          }}
        />
      )}
    </>
  );
}

export default ProfileEditor;
