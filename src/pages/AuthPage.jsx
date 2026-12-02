import { NavLink } from "react-router";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

export default function AuthPage({ mode, setLoggedIn}) {
  const isRegister = mode === "register";

  return (
    <div className="auth-page-container glass-panel">
        <NavLink to={'/register'}>Register</NavLink>
        <NavLink to={'/login'}>Login</NavLink>
      <div className="auth-form">
        {isRegister ? <RegisterForm setLoggedIn={setLoggedIn}/> : <LoginForm setLoggedIn={setLoggedIn}/>}
      </div>
    </div>
  );
}
