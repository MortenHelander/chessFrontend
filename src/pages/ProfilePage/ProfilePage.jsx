import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthProvider/AuthProvider";
import facade from "../../apiFacade";
import FormField from "../../components/authcomponents/FormField/FormField";
import { useNavigate } from "react-router";
import { onChange } from "../../utils/useForm";

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState();

  useEffect(() => {
    facade
      .getUser(user.id)
      .then((data) => {
        setProfile(data);
        setForm({
          username: data.username,
          email: data.email,
          firstName: data.username,
          lastName: data.lastName,
        });
      })
      .catch((err) => {
        if (err.status) {
          setServerError(err.message);
        } else {
          setServerError("Could not reach the server");
        }
      });
  }, [user.id]);

  const changed =
    form &&
    (form.username !== profile.username ||
      form.email !== form.email ||
      profile.firstName !== form.firstName ||
      profile.lastName !== form.lastName);

  const handleSubmit = (event) => {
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
        setSuccess("Profile updated");
        if (form.username !== profile.username) {
          facade.logout();
          navigate("/login", {
            state: {
              message:
                "Username changed. Please log in with your new username.",
            },
          });
          return;
        }
      })
      .catch((err) => {
        if (err.code === 409) {
          setErrors({ username: [err.message] });
        } else {
          setServerError(err.message);
        }
      })
      .finally(() => setSaving(false));
  };

  if (!form) {
    return serverError ? (
      <p className="error" role="alert">
        {serverError}
      </p>
    ) : (
      <p className="loading">Loading profile...</p>
    );
  }

  return (
    <div className="auth-page-container glass-panel">
      <h1>Your profile</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <FormField
          name="username"
          label="Username"
          type="text"
          onChange={onChange}
          value={form.username}
          error={errors.username}
        />
        <p className="field-hint">Changing your username requires you to login again</p>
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
      </form>
    </div>
  );
}
