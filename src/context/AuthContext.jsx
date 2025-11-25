import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("raynottUser")) || null
    );
    const [token, setToken] = useState(localStorage.getItem("raynottToken") || "");

    const login = ({ user, token }) => {
        setUser(user);
        setToken(token);
        localStorage.setItem("raynottUser", JSON.stringify(user));
        localStorage.setItem("raynottToken", token);
    };

    const logout = () => {
        setUser(null);
        setToken("");
        localStorage.removeItem("raynottUser");
        localStorage.removeItem("raynottToken");
    };

    useEffect(() => {
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
