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

  if (formFields.username.length === 0) {
    newErrors.username = 'Логин обязателен';
  } else if (formFields.username.length < 3) {
    newErrors.username = 'Логин минимум 3 символа';
  } else if (formFields.username.length > 100) {
    newErrors.username = 'Логин максимум 100 символов';
  } else if (!/^[\p{L}0-9._-]+$/u.test(formFields.username)) {
    newErrors.username = 'Используйте только буквы, цифры и символы . _ -';
  }

  if (!formFields.email) {
    newErrors.email = 'Email обязателен';
  } else if (formFields.email.length > 320) {
    newErrors.email = 'Email слишком длинный (максимум 320 символов)';
  } else if (!/\S+@\S+\.\S+/.test(formFields.email)) {
    newErrors.email = 'Некорректный email';
  }

  if (!formFields.password) {
    newErrors.password = 'Пароль обязателен';
  } else if (formFields.password.length < 8) {
    newErrors.password = 'Пароль минимум 8 символов';
  } else if (formFields.password.length > 72) {
    newErrors.password = 'Пароль максимум 72 символа';
  } else if (/[\x00-\x1F\x7F]/.test(formFields.password)) {
    newErrors.password = 'Пароль содержит недопустимые невидимые символы';
  }

  if (formFields.password !== formFields.repeatPassword) {
    newErrors.repeatPassword = 'Пароли должны совпадать';
  }

  if (!formFields.isAgreement) {
    newErrors.isAgreement = 'Пожалуйста, примите условия соглашения';
  }

  return newErrors;
};
