import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [ login, setLogin ] = useState(false)

    const Login = () => setLogin(true);
    const Logout = () => setLogin(false);

    return(
        <AuthContext.Provider value={{ login, Login, Logout }}>
            {children}
        </AuthContext.Provider>
    )
}