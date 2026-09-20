import { useTheme } from 'styled-components';
import { ButtonsWrapper, DeleteWrapper, Form } from './styled';
import Button from '@/components/ui/button/button';
import Title from '@/components/ui/title/title';
import { useAppDispatch } from '@/app/hooks';
import { deleteAccount } from '@/features/user/user-slice';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '@/consts';
import { Description, Text } from '@/components/styled';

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
    <DeleteWrapper>
      <Form
        onSubmit={(evt) => {
          evt.preventDefault();
          handleDelete();
        }}
      >
        <Title level={2} size="small">
          Подтвердите удаление аккаунта
        </Title>

        <div>
          <Text>
            Аккаунт станет неактивным. В течение 7 дней вы сможете восстановить
            его вместе с прогрессом и другими данными — для этого
            зарегистрируйтесь снова с той же электронной почтой.
          </Text>
          <Text>
            После этого срока аккаунт будет удалён автоматически.{' '}
            <strong>
              Восстановить прогресс и результаты после удаления будет невозможно
            </strong>
            .
          </Text>
        </div>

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
    </DeleteWrapper>
  );
}

export default DeletionConfirmationStep;
