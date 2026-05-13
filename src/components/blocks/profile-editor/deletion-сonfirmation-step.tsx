import { useTheme } from 'styled-components';
import { ButtonsWrapper, Form } from './styled';
import Button from '@/components/ui/button/button';
import Title from '@/components/ui/title/title';
import { useAppDispatch } from '@/components/app/hooks';
import { deleteAccount } from '@/features/user/user-slice';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';

interface DeletionConfirmationStepProps {
  onBack?: () => void;
  onSuccess?: () => void;
}

function DeletionConfirmationStep({
  onBack,
  onSuccess,
}: DeletionConfirmationStepProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      dispatch(deleteAccount()).unwrap();
      onSuccess?.();
      navigate(AppRoute.PROGRAM, { replace: true });
    } catch {
      console.log('account deletion error');
    }
  };

  return (
    <Form
      onSubmit={(evt) => {
        evt.preventDefault();
        handleDelete();
      }}
    >
      <Title level={2} size="small">
        Подтвердите удаление аккаунта
      </Title>
      <ButtonsWrapper>
        <Button onClick={onBack} as="button" buttonStyle="secondary">
          Назад
        </Button>
        <Button
          style={{
            backgroundColor: theme.colors.error,
          }}
          type="submit"
          as="button"
          buttonStyle="primary"
        >
          Подтвердить
        </Button>
      </ButtonsWrapper>
    </Form>
  );
}

export default DeletionConfirmationStep;
