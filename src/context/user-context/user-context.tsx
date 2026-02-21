import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useState,
} from 'react';

interface userContextType {
  setUser: Dispatch<SetStateAction<User | null>>;
  user: User | null;
  logout: () => void;
}

const UserContext = createContext<userContextType | null>(null);

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useProgressContext must be used within UserProvider');
  }

  return context;
};

function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const logout = useCallback(async () => {
    const response = await fetch('/api/users/logout', {
      method: 'POST',
    });

    if (response.ok) {
      setUser(null);
    }
  }, []);

  return (
    <UserContext.Provider value={{ setUser, user, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
