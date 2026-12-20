import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthProvider/AuthProvider";
import facade from "../../apiFacade";
import FormField from "../../components/authcomponents/FormField/FormField";
import { useNavigate } from "react-router";
import { useForm } from "../../utils/useForm";
import {
  validateUsername,
  validateFirstName,
  validateLastName,
  validateEmail,
} from "../../utils/validators";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const { form, errors, setErrors, handleChange, reset } = useForm({ username: "", firstName: "", lastName: "", email: ""});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    facade
      .fetchUser(user.id)
      .then((data) => {
        setProfile(data);
        reset(toForm(data));
      })
      .catch((err) => {
        console.error("Loading profile failed:", err);
        if (err.status) {
          setServerError(err.message);
        } else {
          setServerError("Could not reach the server");
        }
      });
  }, [user.id, reset]);

  function validate(form) {
      const e = {};
  
      addIfAny("username", validateUsername(form.username));
      addIfAny("firstName", validateFirstName(form.firstName));
      addIfAny("lastName", validateLastName(form.lastName));
      addIfAny("email", validateEmail(form.email));
  
      function addIfAny(key, messages) {
        if (messages.length > 0) {
          e[key] = messages;
        }
      }
      return e;
    }

  const handleSubmit = (event) => {
    setServerError("");
    setSuccess("");
    event.preventDefault();
    const foundErrors = validate(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }
    setSaving(true);
    facade
      .updateUser(user.id, form)
      .then((updated) => {
        setProfile(updated);
        if (form.username !== profile.username) {
          logout();
          navigate("/login", {
            state: {
              message:
                "Username changed. Please log in with your new username.",
            },
          });
          return;
        }
        setSuccess("Profile updated");
      })
      .catch((err) => {
        if (err.status === 409) {
          setErrors({ username: [err.message] });
        } else if(err.status){
            setServerError(err.message);
        } else {
          setServerError("Could not reach the server");
        }
      })
      .finally(() => setSaving(false));
  };

  if (!profile) {
    return serverError ? (
      <p className="form-error" role="alert">
        {serverError}
      </p>
    ) : (
      <p className="loading">Loading profile...</p>
    );
  }

  const changed =
    (form.username !== profile.username ||
      form.email !== profile.email ||
      form.firstName !== profile.firstName ||
      form.lastName !== profile.lastName);

  return (
    <div className="auth-page-container glass-panel">
      <h1>Your profile</h1>
      <div className="auth-form">
      <form onSubmit={handleSubmit}>
        <FormField
          name="username"
          label="Username"
          type="text"
          onChange={handleChange}
          value={form.username}
          error={errors.username}
        />
        <p className="field-hint">Changing your username requires you to login again</p>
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
        {serverError && <p className="form-error" role="alert">{serverError}</p>}
        {success && <p className="form-success" role="status">{success}</p>}
        <button type="submit" disabled={!changed || saving}>{saving ? "Saving..." : "Save changes"}</button>
        {changed && <button className="cancel-button" type="button" onClick={() => reset(toForm(profile))}>Cancel</button>}
      </form>
      </div>
    </div>
  );
}

const toForm = (p) => ({ username: p.username ?? "", firstName: p.firstName ?? "", lastName: p.lastName ?? "", email: p.email ?? ""}); //guarded against null
