import { NavLink } from "react-router";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";

  return (
    <div className="auth-page-container glass-panel">
        <NavLink to={'/register'}>Register</NavLink>
        <NavLink to={'/login'}>Login</NavLink>
      <div className="auth-form">
        {isRegister ? <RegisterForm /> : <LoginForm />}
      </div>
    </div>
  );
}
