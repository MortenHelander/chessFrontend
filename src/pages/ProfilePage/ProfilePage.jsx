import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../contexts/AuthProvider/AuthProvider";
import facade from "../../apiFacade";
import FormField from "../../components/authcomponents/FormField/FormField";
import { useForm } from "../../utils/useForm";
import {
  validateUsername,
  validateFirstName,
  validateLastName,
  validateEmail,
} from "../../utils/validators";
import styles from "./ProfilePage.module.css";

// The fields shown on the page, in order. Used for both the view and the edit form.
const FIELDS = [
  { name: "username", label: "Username", type: "text", autoComplete: "username" },
  { name: "firstName", label: "First name", type: "text", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", type: "text", autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
];

const EMPTY_FORM = { username: "", firstName: "", lastName: "", email: "" };

// Picks the editable fields out of the profile. ?? "" keeps inputs controlled if a value is null.
function toForm(profile) {
  return {
    username: profile.username ?? "",
    firstName: profile.firstName ?? "",
    lastName: profile.lastName ?? "",
    email: profile.email ?? "",
  };
}

// Server errors have a status. Anything else is a network problem or a bug: log it so it's never hidden.
function errorMessage(err) {
  if (err?.status) {
    return err.message;
  }
  console.error(err);
  return "Something went wrong. Check your connection and try again.";
}

function validate(values) {
  const errors = {};
  const addIfAny = (key, messages) => {
    if (messages.length > 0) {
      errors[key] = messages;
    }
  };
  addIfAny("username", validateUsername(values.username));
  addIfAny("firstName", validateFirstName(values.firstName));
  addIfAny("lastName", validateLastName(values.lastName));
  addIfAny("email", validateEmail(values.email));
  return errors;
}

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { form, errors, setErrors, handleChange, reset } = useForm(EMPTY_FORM);

  const [profile, setProfile] = useState(null); // what is saved on the server
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  const userId = user?.id;

  const loadProfile = useCallback(() => {
    if (!userId) {
      setLoadError("Your session is missing user information. Please log in again.");
      return;
    }
    setLoadError("");
    facade
      .fetchUser(userId)
      .then(setProfile)
      .catch((err) => setLoadError(errorMessage(err)));
  }, [userId]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // ---------- loading / error ----------
  if (loadError) {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <p className={styles.error} role="alert">{loadError}</p>
          <button type="button" className={styles.primaryButton} onClick={loadProfile}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!profile) {
    return <p className={styles.loading}>Loading profile...</p>;
  }

  // ---------- derived values ----------
  const saved = toForm(profile);
  const changed = FIELDS.some((field) => form[field.name].trim() !== saved[field.name]);

  // ---------- handlers ----------
  const startEditing = () => {
    reset(saved);
    setServerError("");
    setSuccess("");
    setEditing(true);
  };

  const cancelEditing = () => {
    reset(saved);
    setServerError("");
    setEditing(false);
  };

  const onFieldChange = (event) => {
    setServerError("");
    handleChange(event);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (saving) {
      return;
    }
    setServerError("");
    setSuccess("");

    const values = {
      username: form.username.trim(),
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
    };

    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }

    const usernameChanged = values.username !== profile.username;

    setSaving(true);
    facade
      .updateUser(userId, values)
      .then(() => {
        // The token is tied to the username, so a new username means a new login
        if (usernameChanged) {
          logout();
          navigate("/login", {
            state: {
              message: "Username changed. Please log in with your new username.",
              username: values.username,
            },
          });
          return;
        }
        // The backend saved exactly these values, so update the local copy with them
        setProfile((prev) => ({ ...prev, ...values }));
        setEditing(false);
        setSuccess("Profile updated");
      })
      .catch((err) => {
        if (err?.status === 409) {
          setErrors({ username: [err.message] });
        } else {
          setServerError(errorMessage(err));
        }
      })
      .finally(() => setSaving(false));
  };

  const initial = (profile.username?.[0] ?? "?").toUpperCase();

  // ---------- render ----------
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <header className={styles.header}>
          <span className={styles.avatar} aria-hidden="true">{initial}</span>
          <div className={styles.headerText}>
            <h1 className={styles.title}>{editing ? "Edit profile" : "Your profile"}</h1>
            <p className={styles.subtitle}>{profile.username}</p>
          </div>
        </header>

        {!editing ? (
          <>
            <dl className={styles.details}>
              {FIELDS.map((field) => (
                <div key={field.name} className={styles.detailRow}>
                  <dt>{field.label}</dt>
                  <dd>{profile[field.name] || "–"}</dd>
                </div>
              ))}
            </dl>

            {success && <p className={styles.success} role="status">{success}</p>}

            <button type="button" className={styles.primaryButton} onClick={startEditing}>
              Edit profile
            </button>
          </>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {FIELDS.map((field) => (
              <div key={field.name}>
                <FormField
                  name={field.name}
                  label={field.label}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  value={form[field.name]}
                  onChange={onFieldChange}
                  error={errors[field.name]}
                />
                {field.name === "username" && (
                  <p className={styles.hint}>Changing your username will log you out.</p>
                )}
              </div>
            ))}

            {serverError && <p className={styles.error} role="alert">{serverError}</p>}

            <div className={styles.actions}>
              <button
                type="submit"
                className={styles.primaryButton}
                disabled={!changed || saving}
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={cancelEditing}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}