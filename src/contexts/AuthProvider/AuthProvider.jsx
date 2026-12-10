import { createContext, useContext, useState } from "react";
import facade from "../../apiFacade";

const AuthContext = createContext();

export default function AuthProvider({children}){
   const [loggedIn, setLoggedIn] = useState(() => facade.loggedIn());

   const login = (credentials) => {
    return facade.login(credentials)
    .then(() => setLoggedIn(true));
   }
   
   const register = (form) => {
      return facade.register(form)
      .then(() => setLoggedIn(true));
   }

   const logout = () => {
    facade.logout();
    setLoggedIn(false);
   }

   return (
    <AuthContext.Provider value={{ loggedIn, login, logout, register}}>
        {children}
        </AuthContext.Provider>
   )
}

export const useAuth = () => useContext(AuthContext);

