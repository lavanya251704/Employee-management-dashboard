import {
  createContext,
  useContext,
  useMemo,
  useState
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() =>
    localStorage.getItem("peopledesk-user")
  );

  
  const login = (email, password) => {
    const normalizedEmail = email.trim();

    if (!normalizedEmail || !password) {
      return false;
    }

    localStorage.setItem(
      "peopledesk-user",
      normalizedEmail
    );

    setUser(normalizedEmail);

    return true;
  };

 
  const logout = () => {

    localStorage.removeItem("peopledesk-user");

    setUser(null);
  };

  const value = useMemo(
    () => ({ user, login, logout }),
    [user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);