import FormField from "../FormField/FormField";
import { useState } from "react";
import { useForm } from "../../../utils/useForm";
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
  const { register } = useAuth();
  const { form, errors, setErrors, handleChange } = useForm({ username: "", firstName: "", lastName: "", email: "", password: "", passwordCheck: ""})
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
        if (err.status === 409) {
          setErrors({ username: [err.message] })
        } else if(err.status) {
          setServerError(err.message);
        } else {
          setServerError("Could not reach the server");
        }
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        name="username"
        label="Username"
        type="text"
        onChange={handleChange}
        value={form.username}
        error={errors.username}
      />
      <FormField
        name="firstName"
        label="First Name"
        type="text"
        onChange={handleChange}
        value={form.firstName}
        error={errors.firstName}
      />
      <FormField
        name="lastName"
        label="Last Name"
        type="text"
        onChange={handleChange}
        value={form.lastName}
        error={errors.lastName}
      />
      <FormField
        name="email"
        label="Email"
        type="text"
        onChange={handleChange}
        value={form.email}
        error={errors.email}
      />
      <FormField
        name="password"
        label="Password"
        type="password"
        onChange={handleChange}
        value={form.password}
        error={errors.password}
      />
      <FormField
        name="passwordCheck"
        label="Repeat Password"
        type="password"
        value={form.passwordCheck}
        onChange={handleChange}
      />
      {serverError && <p className="form-error" role="alert">{serverError}</p>}
      <button type="submit">Register</button>
    </form>
  );
}