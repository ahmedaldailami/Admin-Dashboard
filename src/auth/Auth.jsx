import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

export const ContextProvider = ({ children }) => {
    const [isValid, setIsValid] = useState(false);
    const [allUser, setAllUser] = useState(() => {
        const storedUsers = localStorage.getItem("users");
        return storedUsers ? JSON.parse(storedUsers) : []
    });

    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(allUser));
    }, [allUser]);


    const login = (user) => {
        setAllUser([...allUser, user])
        setIsValid(allUser.filter((e) => e.email === user.email))
    };
    const logout = () => {
        setAllUser(null);
    };

    return (
        <AuthContext.Provider value={{ allUser, isValid, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};