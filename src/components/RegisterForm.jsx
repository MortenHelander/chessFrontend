import FormField from "./FormField";
import { useState } from "react";
import facade from "../apiFacade";

export default function RegisterForm({setLoggedIn}) {
  const init = {username: "", password: ""};
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  
  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    const credentials = {username, password};
    facade.login(credentials)
    .then(() => setLoggedIn(true))
    .catch((err) => {
      if(err.status){
        err.fullError.then((e)=>setError(e.message))
      }else{
        setError("Could not reach the server")
      }
    });
  }


  const onChange = (event) => {
    setLoginCredentials({...loginCredentials,[event.target.id]: event.target.value});
  }

  return (
    <form onSubmit={handleSubmit}>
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
        <button type="submit">Login</button>
    </form>
  );
}
