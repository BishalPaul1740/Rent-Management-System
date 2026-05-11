import { createContext, useContext, useEffect, useState } from "react";

import {
  getToken,
  getUser,
  removeToken,
  removeUser,
  saveToken,
  saveUser,
} from "../utils/localStorage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {

    const storedToken = getToken();
    const storedUser = getUser();

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
    }

  }, []);

  const login = (userData, jwtToken) => {

    saveUser(userData);
    saveToken(jwtToken);

    setUser(userData);
    setToken(jwtToken);
  };

  const logout = () => {

    removeUser();
    removeToken();

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = ()=>{
    return useContext(AuthContext);
};