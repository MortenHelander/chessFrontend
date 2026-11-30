import { NavLink } from "react-router";
import FormField from "../components/FormField";

export default function AuthPage({ mode }) {
  const []
  const isRegister = mode === "register";

  return (
    <div className="auth-page-container glass-panel">
        <NavLink to={'/register'}>Register</NavLink>
        <NavLink to={'login'}>Login</NavLink>
      <div className="auth-form">
        <form>
          {isRegister : 
          <FormField name={'Username'} label={username} type={'text'} value={}/>}
        </form>
      </div>
    </div>
  );
}
