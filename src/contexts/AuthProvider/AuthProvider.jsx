import { createContext, useContext, useState } from "react";
import facade from "../../apiFacade";
import js from "@eslint/js";

const AuthContext = createContext();

export default function AuthProvider({children}){
   const [loggedIn, setLoggedIn] = useState(() => facade.loggedIn());

   const decodeToken = (token) => {
      try{
      const payloadPart = token.split(".")[1];
      const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
      const binary = atob(base64);
      const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      const claims = JSON.parse(json);
      return claims;
      
      
      }catch{ return null; } //keeps app from breaking if user can't be decoded from token
   }

   const getUserFromToken= (token) => {
      const claims = decodeToken(token);
      if(!claims){
         return null;
      }
      return { id: claims.userId, username: claims.sub, roles: claims.roles}
   }

   const isTokenExpired = (token) => {
      const claims = decodeToken(token);
      if(!claims){
         return null;
      }
      if(!claims.exp){
         return false;
      }
      return claims.exp * 1000 < Date.now(); //times 1000 to get the tokens seconds to milliseconds
   }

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

