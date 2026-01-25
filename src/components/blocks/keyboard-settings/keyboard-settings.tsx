import Button from '@/components/ui/button/button';
import { ButtonsWrapper, Fieldset, Form, Title } from './styled';
import Checkbox from '@/components/ui/checkbox/checkbox';
import { VisuallyHiddenText } from '@/components/styled';

interface KeyboardSettinsProps {
  onSave: () => void;
  onCancel: () => void;
  newKeyboardSettings: KeyboardSettings;
  onChangeSettings: (_newSettings: KeyboardSettings) => void;
}

function KeyboardSettins({
  newKeyboardSettings,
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
          checked={newKeyboardSettings.isShowKeyboard}
          onChange={() =>
            onChangeSettings({
              ...newKeyboardSettings,
              isShowKeyboard: !newKeyboardSettings.isShowKeyboard,
            })
          }
        />
        <Checkbox
          label="Показывать зоны пальцев"
          name="showFingers"
          checked={newKeyboardSettings.isFingerColoring}
          onChange={() =>
            onChangeSettings({
              ...newKeyboardSettings,
              isFingerColoring: !newKeyboardSettings.isFingerColoring,
            })
          }
        />
        <Checkbox
          label="Показывать текущую клавишу"
          name="showCurrentKey"
          checked={newKeyboardSettings.isShowCurrentKey}
          onChange={() =>
            onChangeSettings({
              ...newKeyboardSettings,
              isShowCurrentKey: !newKeyboardSettings.isShowCurrentKey,
            })
          }
        />
      </Fieldset>
      <ButtonsWrapper>
        <Button
          type="button"
          buttonStyle="secondary"
          onClick={() => onCancel()}
        >
          Отмена
        </Button>
        <Button type="button" buttonStyle="primary" onClick={() => onSave()}>
          Сохранить
        </Button>
      </ButtonsWrapper>
    </Form>
  );
}

export default KeyboardSettins;
