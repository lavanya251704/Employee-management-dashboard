import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";

const AuthContext = createContext(null);

export const MOCK_CREDENTIALS = {
  email: "demo@hrdesk.com",
  password: " d@mo2O26"
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("hrdesk-user");

    if (savedUser?.trim().toLowerCase() === MOCK_CREDENTIALS.email) {
      return MOCK_CREDENTIALS.email;
    }

    localStorage.removeItem("hrdesk-user");
    return null;
  });

  
  const login = useCallback((email, password) => {
    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";
    const normalizedPassword =
      typeof password === "string" ? password.trim() : "";

    if (
      normalizedEmail !== MOCK_CREDENTIALS.email ||
      normalizedPassword !== MOCK_CREDENTIALS.password.trim()
    ) {
      return false;
    }

    localStorage.setItem(
      "hrdesk-user",
      MOCK_CREDENTIALS.email
    );

    setUser(MOCK_CREDENTIALS.email);

    return true;
  }, []);

  const logout = useCallback(() => {

    localStorage.removeItem("hrdesk-user");

    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, login, logout }),
    [user, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};