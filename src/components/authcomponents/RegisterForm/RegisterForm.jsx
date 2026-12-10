import FormField from "../FormField/FormField";
import { useState } from "react";
import facade from "../../../apiFacade";
import {
  validateUsername,
  validateFirstName,
  validateLastName,
  validateEmail,
  validatePassword,
} from "../../../utils/validators";

import { useNavigate } from "react-router";
import { useAuth } from "../../../contexts/AuthProvider/AuthProvider";

export default function RegisterForm() {
  const init = {
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    passwordCheck: "",
  };
  const { register } = useAuth();
  const [form, setForm] = useState(init);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  function validate(form) {
    const e = {};

    addIfAny("username", validateUsername(form.username));
    addIfAny("firstName", validateFirstName(form.firstName));
    addIfAny("lastName", validateLastName(form.lastName));
    addIfAny("email", validateEmail(form.email));
    addIfAny("password", validatePassword(form.password, form.passwordCheck));

    function addIfAny(key, messages) {
      if (messages.length > 0) {
        e[key] = messages;
      }
    }
    return e;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setServerError("");

    const foundErrors = validate(form);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      //don't call api unless no errors
      return;
    }
    register(form)
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        if (err.status) {
          err.fullError.then((e) => setServerError(e.message));
        } else {
          setServerError("Could not reach the server");
        }
      });
  };

  const onChange = (event) => {
    const name = event.target.name;
    setForm((prev) => ({ ...prev, [name]: event.target.value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined })); //sets the current state to undefined to remove the error as the user is editing
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        name="username"
        label="Username"
        type="text"
        onChange={onChange}
        value={form.username}
        error={errors.username}
      />
      <FormField
        name="firstName"
        label="First Name"
        type="text"
        onChange={onChange}
        value={form.firstName}
        error={errors.firstName}
      />
      <FormField
        name="lastName"
        label="Last Name"
        type="text"
        onChange={onChange}
        value={form.lastName}
        error={errors.lastName}
      />
      <FormField
        name="email"
        label="Email"
        type="text"
        onChange={onChange}
        value={form.email}
        error={errors.email}
      />
      <FormField
        name="password"
        label="Password"
        type="password"
        onChange={onChange}
        value={form.password}
        error={errors.password}
      />
      <FormField
        name="passwordCheck"
        label="Repeat Password"
        type="password"
        value={form.passwordCheck}
        onChange={onChange}
      />
      {serverError && <p className="form-field-error">{serverError}</p>}
      <button type="submit">Register</button>
    </form>
  );
}
