import Button from '@/components/ui/button/button';
import { ButtonsWrapper, Fieldset, Form, Title } from './styled';
import Checkbox from '@/components/ui/checkbox/checkbox';
import { useState } from 'react';
import { VisuallyHiddenText } from '@/components/styled';

interface KeyboardSettinsProps {
  onCancel: () => void;
}

function KeyboardSettins({ onCancel }: KeyboardSettinsProps) {
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [showFingers, setShowFingers] = useState(false);
  const [showCurrentKey, setShowCurrentKey] = useState(false);
  return (
    <Form>
      <Title>Настройки</Title>
      <Fieldset>
        <VisuallyHiddenText as="legend">Клавиатура</VisuallyHiddenText>
        <Checkbox
          label="Показать клавиатуру"
          name="showKeyboard"
          checked={showKeyboard}
          onChange={() => setShowKeyboard(!showKeyboard)}
        />
        <Checkbox
          label="Показывать зоны пальцев"
          name="showFingers"
          checked={showFingers}
          onChange={() => setShowFingers(!showFingers)}
        />
        <Checkbox
          label="Показывать текущую клавишу"
          name="showCurrentKey"
          checked={showCurrentKey}
          onChange={() => setShowCurrentKey(!showCurrentKey)}
        />
      </Fieldset>
      <ButtonsWrapper>
        <Button type="button" buttonStyle="secondary" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="button" buttonStyle="primary">
          Сохранить
        </Button>
      </ButtonsWrapper>
    </Form>
  );
}

export default KeyboardSettins;
