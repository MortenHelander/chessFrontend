import FormField from "../FormField/FormField";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../../../contexts/AuthProvider/AuthProvider";
import { useForm } from "../../../utils/useForm";

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { form, handleChange } = useForm({ username: "", password: "" });
  const [error, setError] = useState("");

  const infoMessage = location.state?.message; //hold info if the user was logged out after changing username

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    login(form)
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        if (err.status) {
          setError(err.message);
        } else {
          setError("Could not reach the server");
        }
      });
  };

  return (
    <>
      {infoMessage && <p className="info">{infoMessage}</p>}
      <form onSubmit={handleSubmit}>
        <FormField
          name="username"
          label="Username"
          type="text"
          value={form.username}
          onChange={handleChange}
        />
        <FormField
          name="password"
          label="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit">Login</button>
      </form>
    </>
  );
}
