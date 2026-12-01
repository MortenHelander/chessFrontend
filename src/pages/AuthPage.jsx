import { NavLink } from "react-router";
import FormField from "../components/FormField";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";

  return (
    <div className="auth-page-container glass-panel">
        <NavLink to={'/register'}>Register</NavLink>
        <NavLink to={'/login'}>Login</NavLink>
      <div className="auth-form">
        <form> 
        </form>
      </div>
    </div>
  );
}
