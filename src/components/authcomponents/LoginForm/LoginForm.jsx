import FormField from "../FormField/FormField";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../contexts/AuthProvider/AuthProvider";


export default function LoginForm() {
  const {login} = useAuth();
  const navigate = useNavigate();
  const init = {username: "", password: ""};
  const [loginCredentials, setLoginCredentials] = useState(init);
  const [error, setError] = useState("");

  
  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    login(loginCredentials)
    .then(() => {
      navigate("/")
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
        {error && <p className="form-field-errors">{error}</p>}
        <button type="submit">Login</button>
    </form>
  );
}
