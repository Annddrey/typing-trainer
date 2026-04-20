import { useEffect, useRef, useState } from 'react';
import { Container, Menu, MenuItem, TriggerWrapper } from './styled';

interface DropdownProps {
  trigger: React.ReactNode; // Элемент, по которому кликаем
  menuItems: React.ReactNode[]; // Массив элементов меню
}

function Dropdown({ trigger, menuItems }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Container ref={containerRef}>
      <TriggerWrapper onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </TriggerWrapper>

      {isOpen && (
        <Menu>
          {menuItems.map((item, index) => (
            <MenuItem key={index} onClick={() => setIsOpen(false)}>
              {item}
            </MenuItem>
          ))}
        </Menu>
      )}
    </Container>
  );
}

export default Dropdown;
