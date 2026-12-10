import { NavLink } from "react-router";

import './AuthPage.css';
import LoginForm from "../../components/authcomponents/LoginForm/LoginForm";
import RegisterForm from "../../components/authcomponents/RegisterForm/RegisterForm";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";

  return (
    <div className={`auth-page-container glass-panel ${isRegister ? "auth-page--register" : "auth-page--login"}`}>
      <div className="auth-tabs">
        <NavLink to={'/register'}>Register</NavLink>
        <NavLink to={'/login'}>Login</NavLink>
        </div>
      <div className="auth-form">
        {isRegister ? <RegisterForm /> : <LoginForm />}
      </div>
    </div>
  );
}
