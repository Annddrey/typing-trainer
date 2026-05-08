import { useEffect, useRef, useState, KeyboardEvent, useId } from 'react';
import { Container, Menu, MenuItem, TriggerWrapper } from './styled';
import { createPortal } from 'react-dom';

export type MenuItem = {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
};

interface DropdownProps {
  trigger: React.ReactNode;
  menuItems: MenuItem[];
}

function Dropdown({ trigger, menuItems }: DropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);

  const [coords, setCoords] = useState({ top: 0, right: 0 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const menuId = useId();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      const clickedInsideTrigger = containerRef.current?.contains(target);

      const clickedInsideMenu = menuRef.current?.contains(target);

      if (!clickedInsideMenu && !clickedInsideTrigger) closeMenu();
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && activeIndex !== null) {
      itemsRef.current[activeIndex]?.focus();
    }
  }, [isOpen, activeIndex]);

  const openMenu = (index: number) => {
    const rect = triggerRef.current?.getBoundingClientRect();

    const right = rect?.right ? window.innerWidth - rect.right : 0;

    setCoords({
      top: (rect?.bottom || 0) + 10,
      right: right,
    });

    setIsOpen(true);
    setActiveIndex(index);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveIndex(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleTriggerKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen) {
          closeMenu();
        } else {
          openMenu(0);
        }
        break;

      case 'ArrowDown':
        e.preventDefault();
        openMenu(0);
        break;

      case 'ArrowUp':
        e.preventDefault();
        openMenu(menuItems.length - 1);
        break;
    }
  };

  const handleItemKeyDown = (e: KeyboardEvent, index: number) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % menuItems.length
        );
        break;

      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === null
            ? menuItems.length - 1
            : (prev - 1 + menuItems.length) % menuItems.length
        );
        break;

      case 'Home':
        e.preventDefault();
        setActiveIndex(0);
        break;

      case 'End':
        e.preventDefault();
        setActiveIndex(menuItems.length - 1);
        break;

      case 'Escape':
        e.preventDefault();
        closeMenu();
        break;

      case 'Tab':
        closeMenu();
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        itemsRef.current[index]?.click();
        break;
    }
  };

  return (
    <Container ref={containerRef}>
      <TriggerWrapper
        ref={triggerRef}
        role="button"
        tabIndex={0}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => (isOpen ? closeMenu() : openMenu(0))}
        onKeyDown={handleTriggerKeyDown}
      >
        {trigger}
      </TriggerWrapper>

      {isOpen &&
        createPortal(
          <Menu
            ref={menuRef}
            style={{
              position: 'fixed',
              top: coords.top,
              right: coords.right,
            }}
            role="menu"
            id={menuId}
          >
            {menuItems.map((item, index) => {
              if (item.to !== undefined) {
                return (
                  <MenuItem
                    key={index}
                    to={item.to}
                    role="menuitem"
                    tabIndex={activeIndex === index ? 0 : -1}
                    ref={(el) => {
                      itemsRef.current[index] = el;
                    }}
                    onClick={() => {
                      closeMenu();
                      if (item.onClick) item.onClick();
                    }}
                    onKeyDown={(e) => handleItemKeyDown(e, index)}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    {item.children}
                  </MenuItem>
                );
              } else {
                return (
                  <MenuItem
                    as="button"
                    key={index}
                    role="menuitem"
                    tabIndex={activeIndex === index ? 0 : -1}
                    ref={(el) => {
                      itemsRef.current[index] = el;
                    }}
                    onClick={() => {
                      closeMenu();
                      if (item.onClick) item.onClick();
                    }}
                    onKeyDown={(e) => handleItemKeyDown(e, index)}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    {item.children}
                  </MenuItem>
                );
              }
            })}
          </Menu>,
          document.body
        )}
    </Container>
  );
}

export default Dropdown;
