export const validationForm = (formFields: {
  username: string;
  email: string;
  password: string;
  repeatPassword: string;
  isAgreement: boolean;
}) => {
  const newErrors = {
    username: '',
    email: '',
    password: '',
    repeatPassword: '',
    isAgreement: '',
  };

  if (formFields.username.length === 0) newErrors.username = 'Логин обязателен';
  else if (formFields.username.length < 3)
    newErrors.username = 'Логин минимум 3 символа';
  else if (!/^[\p{L}0-9._-]+$/u.test(formFields.username))
    newErrors.username = 'Используйте только буквы, цифры и символы . _ -';

  if (!formFields.email) newErrors.email = 'Email обязателен';
  else if (!/\S+@\S+\.\S+/.test(formFields.email))
    newErrors.email = 'Некорректный email';

  if (!formFields.password) newErrors.password = 'Пароль обязателен';
  else if (formFields.password.length < 6)
    newErrors.password = 'Пароль минимум 6 символов';

  if (formFields.password !== formFields.repeatPassword)
    newErrors.repeatPassword = 'Пароли должны совпадать';

  if (!formFields.isAgreement)
    newErrors.isAgreement = 'Пожалуйста, примите условия соглашения';

  return newErrors;
};
