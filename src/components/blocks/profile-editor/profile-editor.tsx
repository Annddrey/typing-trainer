import { VisuallyHiddenText } from '@/components/styled';
import { ButtonsWrapper, Form } from './styled';
import InputField from '@/components/ui/input-field/input-field';
import { useMemo, useState } from 'react';
import { handleBlur } from '@/utils/helpers';
import Button from '@/components/ui/button/button';
import { useAppDispatch } from '@/components/app/hooks';
import { deleteAccount, updateUsername } from '@/features/user/user-slice';
import { useTheme } from 'styled-components';

function ProfileEditor() {
  const theme = useTheme();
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

    dispatch(updateUsername(dataRequest));
  };

  const handleDelete = async () => {
    dispatch(deleteAccount());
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
