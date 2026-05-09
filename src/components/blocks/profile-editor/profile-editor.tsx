import { VisuallyHiddenText } from '@/components/styled';
import { ButtonsWrapper, Form } from './styled';
import InputField from '@/components/ui/input-field/input-field';
import { useMemo, useState } from 'react';
import { handleBlur } from '@/utils/helpers';
import Button from '@/components/ui/button/button';
import { useAppDispatch } from '@/components/app/hooks';
import { deleteAccount, updateUsername } from '@/features/user/user-slice';
import { useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';

interface ProfileEditorProps {
  onUpdateUsername?: () => void;
  onDeleteAccoutn?: () => void;
}

function ProfileEditor({
  onUpdateUsername,
  onDeleteAccoutn,
}: ProfileEditorProps) {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [usernameInput, setUsernameInput] = useState('');
  const [touched, setTouched] = useState({ username: false });

  const validateForm = useMemo(() => {
    const newErrors = {
      usernameError: '',
    };

    if (usernameInput.length === 0)
      newErrors.usernameError = 'Логин обязателен';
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
      dispatch(updateUsername(dataRequest)).unwrap();
      setUsernameInput('');
      setTouched({ username: false });
      onUpdateUsername?.();
    } catch {
      console.error('username change error');
    }
  };

  const handleDelete = async () => {
    try {
      dispatch(deleteAccount()).unwrap();
      setUsernameInput('');
      setTouched({ username: false });
      onDeleteAccoutn?.();
      navigate(AppRoute.PROGRAM, { replace: true });
    } catch {
      console.log('account deletion error');
    }
  };
  return (
    <Form
      onSubmit={(evt) => {
        evt.preventDefault();
        handleSubmit();
      }}
    >
      <VisuallyHiddenText as="h2">Редактирование профиля</VisuallyHiddenText>

      <InputField
        value={usernameInput}
        labelText="Логин"
        type="text"
        required
        onChange={(evt) => {
          setUsernameInput(evt.target.value);
        }}
        onBlur={() => handleBlur(setTouched, 'username')}
        errorText={touched.username ? validateForm.usernameError : undefined}
      />

      <ButtonsWrapper>
        <Button
          style={{
            backgroundColor: theme.colors.error,
          }}
          onClick={handleDelete}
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
  );
}

export default ProfileEditor;
