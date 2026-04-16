import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { AuthForm, AuthTitle, AuthWrapper } from '@/components/styled';
import InputField from '@/components/ui/input-field/input-field';
import { ButtonsWrapper } from '../registration/styled';
import Button from '@/components/ui/button/button';

function ChangePassword() {
  return (
    <SectionWrapper>
      <AuthWrapper>
        <AuthTitle level={1}>Сменить пароль</AuthTitle>
        <AuthForm>
          <InputField
            name="email"
            value=""
            labelText="Ваша почта"
            type="email"
            placeholder="abc@email.com"
            required
            height={36}
          />
          <InputField
            name="password"
            value=""
            labelText="Новый пароль"
            type="password"
            required
            height={36}
          />
          <InputField
            name="repeatPassword"
            value=""
            labelText="Новый пароль"
            type="password"
            required
            height={36}
          />

          <InputField
            name="emailCode"
            value=""
            labelText="Код для подтверждения почты"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            required
            height={36}
            pattern={'\\d{6}'}
          />

          <ButtonsWrapper>
            <Button type="button" buttonStyle="secondary">
              Отправить код
            </Button>

            <Button type="submit" buttonStyle="primary">
              Подтвердить
            </Button>
          </ButtonsWrapper>
        </AuthForm>
      </AuthWrapper>
    </SectionWrapper>
  );
}

export default ChangePassword;
