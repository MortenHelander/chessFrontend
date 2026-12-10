import { createContext, useContext, useEffect, useState } from "react";
import facade from "../../apiFacade";

const AuthContext = createContext();

export default function AuthProvider({children}){
   const [user, setUser] = useState(() => facade.getUser());
   const loggedIn = user !== null;

   useEffect(() => {
      facade.setOnUnauthorized(() => setUser(null))
   }, []);

   const login = (credentials) => {
    return facade.login(credentials)
    .then(() => setUser(facade.getUser()));
   }
   
   const register = (form) => {
      return facade.register(form)
      .then(() => setUser(facade.getUser()));
   }

   const logout = () => {
    facade.logout();
    setUser(null);
   }

   return (
    <AuthContext.Provider value={{ loggedIn, user, login, logout, register}}>
        {children}
        </AuthContext.Provider>
   )
}

export const useAuth = () => useContext(AuthContext);

