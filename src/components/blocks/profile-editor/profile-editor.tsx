import { VisuallyHiddenText } from '@/components/styled';
import { Form } from './styled';
import InputField from '@/components/ui/input-field/input-field';
import { useMemo, useState } from 'react';
import { handleBlur } from '@/utils/helpers';
import Button from '@/components/ui/button/button';
import { useAppDispatch } from '@/components/app/hooks';
import { updateUsername } from '@/features/user/user-slice';

function ProfileEditor() {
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

    return newErrors;
  }, [usernameInput]);

  const handleSubmit = async () => {
    if (validateForm.usernameError) return;

    const dataRequest = {
      username: usernameInput,
    };

    dispatch(updateUsername(dataRequest));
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
        labelText="имя пользователя"
        type="text"
        required
        onChange={(evt) => {
          setUsernameInput(evt.target.value);
        }}
        onBlur={() => handleBlur('username', setTouched)}
        errorText={touched.username ? validateForm.usernameError : undefined}
      />

      <Button type="submit" as="button" buttonStyle="primary">
        Сохранить
      </Button>
    </Form>
  );
}

export default ProfileEditor;
