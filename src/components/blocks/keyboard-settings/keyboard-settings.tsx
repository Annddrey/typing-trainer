import Button from '@/components/ui/button/button';
import { ButtonsWrapper, Fieldset, Form, Title } from './styled';
import Checkbox from '@/components/ui/checkbox/checkbox';
import { VisuallyHiddenText } from '@/components/styled';

interface KeyboardSettinsProps {
  keyboardSettings: KeyboardSettings;
  onChangeSettings: (_newSettings: KeyboardSettings) => void;
  onSave: () => void;
  onCancel: () => void;
}

function KeyboardSettins({
  keyboardSettings,
  onChangeSettings,
  onSave,
  onCancel,
}: KeyboardSettinsProps) {
  return (
    <Form>
      <Title>Настройки</Title>
      <Fieldset>
        <VisuallyHiddenText as="legend">Клавиатура</VisuallyHiddenText>
        <Checkbox
          label="Показать клавиатуру"
          name="showKeyboard"
          checked={keyboardSettings.isShowKeyboard}
          onChange={() =>
            onChangeSettings({
              ...keyboardSettings,
              isShowKeyboard: !keyboardSettings.isShowKeyboard,
            })
          }
        />
        <Checkbox
          label="Показывать зоны пальцев"
          name="showFingers"
          checked={keyboardSettings.isFingerColoring}
          onChange={() =>
            onChangeSettings({
              ...keyboardSettings,
              isFingerColoring: !keyboardSettings.isFingerColoring,
            })
          }
        />
        <Checkbox
          label="Показывать текущую клавишу"
          name="showCurrentKey"
          checked={keyboardSettings.isShowCurrentKey}
          onChange={() =>
            onChangeSettings({
              ...keyboardSettings,
              isShowCurrentKey: !keyboardSettings.isShowCurrentKey,
            })
          }
        />
      </Fieldset>

      <ButtonsWrapper>
        <Button type="button" buttonStyle="secondary" onClick={onCancel}>
          Отмена
        </Button>

        <Button type="button" buttonStyle="primary" onClick={onSave}>
          Сохранить
        </Button>
      </ButtonsWrapper>
    </Form>
  );
}

export default KeyboardSettins;
