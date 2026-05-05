import { VisuallyHiddenText } from '@/components/styled';
import { ButtonWrapper, Description, Fieldset, Form, Title } from './styled';
import Radio from '@/components/ui/radio/radio';
import Button from '@/components/ui/button/button';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/components/app/hooks';
import { useResolveProgressMutation } from '@/features/progress/progress-api';
import { selectLocalProgress } from '@/features/progress/progress-selectors';
import { clearLocalProgress } from '@/features/progress/progress-slice';

interface SelectProgressProps {
  onSelectStrategy: () => void;
}

function SelectProgress({ onSelectStrategy }: SelectProgressProps) {
  const dispatch = useAppDispatch();
  const localProgress = useAppSelector(selectLocalProgress);
  const [resolveProgress] = useResolveProgressMutation();
  const [selectedStrategy, setSelectedStrategy] =
    useState<ProgressMergeStrategy | null>(null);

  const handleSubmit = async (evt: React.FormEvent) => {
    evt.preventDefault();

    if (!selectedStrategy) return;

    const progressResolveRequest: ProgressResolveRequest = {
      strategy: selectedStrategy,
      localProgress: { progress: localProgress },
    };

    try {
      await resolveProgress(progressResolveRequest).unwrap();

      dispatch(clearLocalProgress());
      onSelectStrategy();
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Form onSubmit={handleSubmit}>
      <Title>Аккаунт восстановлен</Title>

      <Description>
        Вы уже регистрировались ранее, и мы восстановили ваш аккаунт.
      </Description>
      <Description>
        Найден сохранённый прогресс в аккаунте и на этом устройстве. Выберите,
        какой использовать:
      </Description>

      <Fieldset>
        <VisuallyHiddenText as="legend">
          Выберите прогресс, который хотите использовать:
        </VisuallyHiddenText>

        <Radio
          label="Продолжить с прогрессом аккаунта"
          name="progress"
          value="USE_REMOTE"
          checked={selectedStrategy === 'USE_REMOTE'}
          onChange={(evt) =>
            setSelectedStrategy(evt.target.value as ProgressMergeStrategy)
          }
        />
        <Radio
          label="Использовать прогресс с этого устройства"
          name="progress"
          value="USE_LOCAL"
          checked={selectedStrategy === 'USE_LOCAL'}
          onChange={(evt) =>
            setSelectedStrategy(evt.target.value as ProgressMergeStrategy)
          }
        />
      </Fieldset>

      <ButtonWrapper>
        <Button
          type="submit"
          buttonStyle="primary"
          disabled={selectedStrategy === null}
        >
          Продолжить
        </Button>
      </ButtonWrapper>
    </Form>
  );
}

export default SelectProgress;
