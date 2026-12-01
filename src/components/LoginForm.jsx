import FormField from "./FormField";
import { useState } from "react";
import facade from "../apiFacade";

export default function LoginForm() {
  const init = {username: "", password: ""};
  const [loginCredentials, setLoginCredentials] = useState(init);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  


  const onChange = (event) => {
    setLoginCredentials({...loginCredentials,[event.target.id]: event.target.value});
  }

  return (
    <form onSubmit={facade.login(username+password)}>
      <FormField
        name="username"
        label="Username"
        type="text"
        value={username}
        onChange={onChange}
      />
      <FormField
      name="password"
        label="Password"
        type={"password"}
        value={password}
        onChange={onChange}
        />
        {error && <p className="form-field-error">{error}</p>}
        <button type="submit"></button>
    </form>
  );
}
