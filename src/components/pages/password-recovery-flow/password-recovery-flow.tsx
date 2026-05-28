import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { AuthTitle, AuthWrapper } from '@/components/styled';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';
import ForgotPasswordStep1 from './forgot-password-step1';
import ForgotPasswordStep2 from './forgot-password-step2';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { resetError } from '@/features/user/user-slice';
import SEO from '@/components/SEO';

function PasswordRecoveryFlow() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');

  useEffect(() => {
    dispatch(resetError());
    if (user) navigate(AppRoute.PROFILE, { replace: true });
  }, [dispatch, navigate, user]);

  const handleStep1Success = (userEmail: string) => {
    setEmail(userEmail);
    setStep(2);
  };

  const handleStep2Success = () => {
    navigate(AppRoute.LOGIN, { replace: true });
  };

  return (
    <>
      <SEO
        title="Восстановление пароля"
        description="Восстановите доступ к аккаунту Flikky, если забыли пароль."
        canonicalUrl={AppRoute.PASSWORD}
        robots="noindex, nofollow"
      />

      <SectionWrapper>
        <AuthWrapper>
          <AuthTitle level={1}>Восстановление пароля</AuthTitle>

          {step === 1 && <ForgotPasswordStep1 onSuccess={handleStep1Success} />}

          {step === 2 && (
            <ForgotPasswordStep2
              email={email}
              onSuccess={handleStep2Success}
              onBack={() => setStep(1)}
            />
          )}
        </AuthWrapper>
      </SectionWrapper>
    </>
  );
}

export default PasswordRecoveryFlow;
