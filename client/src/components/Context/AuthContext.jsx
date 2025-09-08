import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);


  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      setAccessToken(token);
    }
  }, []);

  const signin = (token) => {
    localStorage.setItem("accessToken", token);
    setAccessToken(token);
  };

  // const logout = () => {
  //   localStorage.removeItem("accessToken");
  //   setAccessToken(null);
  // };

  return (
    <AuthContext.Provider value={{ accessToken, signin }}>
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);
