import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user from localStorage on refresh
  useEffect(() => {
    const token = localStorage.getItem("thatway_token");
    const role = localStorage.getItem("thatway_role");
    const id = localStorage.getItem("thatway_userId");
    const name = localStorage.getItem("thatway_userName");

    if (token && role && id) {
      setUser({
        token,
        role,
        id,
        name,
      });
    }
  }, []);

  // Save user during login
  const login = (data) => {
    localStorage.setItem("thatway_token", data.token);
    localStorage.setItem("thatway_role", data.role);
    localStorage.setItem("thatway_userId", data.id);
    localStorage.setItem("thatway_userName", data.name);

    setUser({
      token: data.token,
      role: data.role,
      id: data.id,
      name: data.name,
    });
  };

  const logout = () => {
    localStorage.removeItem("thatway_token");
    localStorage.removeItem("thatway_role");
    localStorage.removeItem("thatway_userId");
    localStorage.removeItem("thatway_userName");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
