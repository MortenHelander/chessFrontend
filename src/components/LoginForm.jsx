import FormField from "./FormField";
import { useState } from "react";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <form>
      <FormField
        name="username"
        label="Username"
        type="text"
        value={username}
        onChange={(e) => {
            setUsername(e.target.value);
        }}
      />
      <FormField
      name="password"
        label="Password"
        type={"password"}
        value={password}
        onChange={(e) => {
            setPassword(e.target.value);
        }}
        />
        {error && <p className="form-field-error">{error}</p>}
    </form>
  );
}
