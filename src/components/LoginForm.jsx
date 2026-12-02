import FormField from "./FormField";
import { useState } from "react";
import facade from "../apiFacade";
import { useNavigate } from "react-router";

export default function LoginForm({setLoggedIn}) {
  const navigate = useNavigate();
  const init = {username: "", password: ""};
  const [loginCredentials, setLoginCredentials] = useState(init);
  const [error, setError] = useState("");

  
  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    facade.login(loginCredentials)
    .then(() => {
      setLoggedIn(true);
      navigate("/frontpage")
  })
    .catch((err) => {
      if(err.status){
        err.fullError.then((e)=>setError(e.message))
      }else{
        setError("Could not reach the server")
      }
    });
  }


  const onChange = (event) => {
    setLoginCredentials({...loginCredentials,[event.target.name]: event.target.value});
  }

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        name="username"
        label="Username"
        type="text"
        value={loginCredentials.username}
        onChange={onChange}
      />
      <FormField
      name="password"
        label="Password"
        type={"password"}
        value={loginCredentials.password}
        onChange={onChange}
        />
        {error && <p className="form-field-error">{error}</p>}
        <button type="submit">Login</button>
    </form>
  );
}
