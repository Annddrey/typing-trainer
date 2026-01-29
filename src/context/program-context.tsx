import TypingPrograms from '@/mocks/typing-program';
import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useState,
} from 'react';

interface ProgramContextType {
  programs: TypingProgram[];
  currentProgram: TypingProgram | null;
  loadPrograms: () => Promise<void>;
  setCurrentProgram: Dispatch<SetStateAction<TypingProgram | null>>;
  isLoading: boolean;
}

const ProgramContext = createContext<ProgramContextType | null>(null);

export const useProgramContext = () => {
  const context = useContext(ProgramContext);
  if (!context) {
    throw new Error('useProgramContext must be used within ProgramProvider');
  }
  return context;
};

function ProgramProvider({ children }: { children: React.ReactNode }) {
  const [programs, setPrograms] = useState<TypingProgram[]>([]);
  const [currentProgram, setCurrentProgram] = useState<TypingProgram | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);

  const loadPrograms = useCallback(async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setPrograms(TypingPrograms);
    setCurrentProgram(TypingPrograms[0] || null);
    setIsLoading(false);
  }, []);

  return (
    <ProgramContext.Provider
      value={{
        programs,
        currentProgram,
        loadPrograms,
        setCurrentProgram,
        isLoading,
      }}
    >
      {children}
    </ProgramContext.Provider>
  );
}

export default ProgramProvider;
