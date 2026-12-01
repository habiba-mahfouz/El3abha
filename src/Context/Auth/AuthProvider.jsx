import { useState, useCallback, useMemo } from "react";
import { AuthContext } from "./AuthContext.js";
import { mockUsers } from "../../Data/Mockdata.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("el3abha-user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((email, password) => {
    const found = mockUsers.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );
    if (!found) {
      throw new Error("INVALID_CREDENTIALS");
    }
    const signedInUser = { ...found };
    setUser(signedInUser);
    localStorage.setItem("el3abha-user", JSON.stringify(signedInUser));
    return found;
  }, []);

  const register = useCallback((newUser) => {
    setUser({ ...newUser });
    localStorage.setItem("el3abha-user", JSON.stringify(newUser));
    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("el3abha-user");
  }, []);

  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser ? { ...updatedUser } : null);
    if (updatedUser) {
      localStorage.setItem("el3abha-user", JSON.stringify(updatedUser));
    } else {
      localStorage.removeItem("el3abha-user");
    }
  }, []);

  const value = useMemo(
    () => ({ user, login, register, logout, updateUser }),
    [user, login, register, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}