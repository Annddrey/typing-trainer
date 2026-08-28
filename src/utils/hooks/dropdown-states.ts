import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

const DROPDOWN_LIST_STATES = 'DROPDOWN_LIST_STATES';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function useDropdownStates() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [dropdownStates, setDropdownStates] = useState<DropdownStates>({});

  useIsomorphicLayoutEffect(() => {
    const savedStates = sessionStorage.getItem(DROPDOWN_LIST_STATES);

    if (savedStates) {
      setDropdownStates(JSON.parse(savedStates));
    }

    setIsHydrated(true);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!isHydrated) return;

    sessionStorage.setItem(
      DROPDOWN_LIST_STATES,
      JSON.stringify(dropdownStates)
    );
  }, [dropdownStates, isHydrated]);

  const getIsOpen = useCallback(
    (id: string) => dropdownStates[id] ?? false,
    [dropdownStates]
  );

  const toggle = useCallback((id: string) => {
    setDropdownStates((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? false),
    }));
  }, []);

  return {
    getIsOpen,
    toggle,
  };
}

export default useDropdownStates;
