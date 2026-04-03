import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

export const ContextProvider = ({ children }) => {
  const [isValid, setIsValid] = useState(false);
  const [allUser, setAllUser] = useState(() => {
    const storedUsers = localStorage.getItem("users");
    return storedUsers
      ? JSON.parse(storedUsers)
      : [{ email: "A@gmail", pass: "123" }];
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(allUser));
  }, [allUser]);

  const login = (user) => {
    const h = allUser.find(
      (item) => item.email === user.email && item.pass === user.pass,
    );
    setIsValid(h);
  };

  const register = (user) => {
    setAllUser([...allUser, user]);
  };

  const logout = () => {
    setAllUser(null);
  };

  return (
    <AuthContext.Provider value={{ allUser, isValid, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
