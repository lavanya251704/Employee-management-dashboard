import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";

const AuthContext = createContext(null);

export const MOCK_CREDENTIALS = {
  email: "demo@peopledesk.com",
  password: "nexa@123"
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("peopledesk-user");

    if (savedUser?.trim().toLowerCase() === MOCK_CREDENTIALS.email) {
      return MOCK_CREDENTIALS.email;
    }

    localStorage.removeItem("peopledesk-user");
    return null;
  });

  
  const login = useCallback((email, password) => {
    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";

    if (
      normalizedEmail !== MOCK_CREDENTIALS.email ||
      password !== MOCK_CREDENTIALS.password
    ) {
      return false;
    }

    localStorage.setItem(
      "peopledesk-user",
      MOCK_CREDENTIALS.email
    );

    setUser(MOCK_CREDENTIALS.email);

    return true;
  }, []);

  const logout = useCallback(() => {

    localStorage.removeItem("peopledesk-user");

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