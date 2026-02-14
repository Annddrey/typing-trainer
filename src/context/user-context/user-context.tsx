import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from 'react';

interface userContextType {
  setUser: Dispatch<SetStateAction<User | null>>;
  user: User | null;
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

  return (
    <UserContext.Provider value={{ setUser, user }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
