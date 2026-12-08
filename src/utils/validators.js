const EMAIL_PATTERN =
  /^[A-Za-z0-9+_.-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const MIN_LENGTH = 2;
const MAX_LENGTH = 50;

export function validateUsername(username) {
  const messages = [];

  if (username == null || username.trim() === "") {
    messages.push("Username is empty");
    return messages;
  }
  if (username.length < 3 || username.length > 16) {
    messages.push("Username must be between 3 and 16 characters long");
  }
  if (!/^[\p{L}\p{N}]+$/u.test(username)) {
    messages.push("Username must consist of only letters and digits");
  }
  return messages;
}

export function validateEmail(email) {
  const messages = [];
  if (email == null || email.trim() === "") {
    messages.push("Email is empty");
    return messages;
  }
  if (!EMAIL_PATTERN.test(email)) {
    messages.push(
      "Email must consist of: (your-email)@(email-provider).(address)",
    );
  }
  return messages;
}

export function validateFirstName(firstName) {
  return validateName(firstName, "First name");
}

export function validateLastName(lastName) {
  return validateName(lastName, "Last name");
}

function validateName(name, fieldName) {
  const messages = [];
  if (name == null || name.trim() === "") {
    messages.push(fieldName + " is empty");
    return messages;
  }
  const trimmed = name.trim();
  if (trimmed.length < MIN_LENGTH || trimmed.length > MAX_LENGTH) {
    messages.push(
      `${fieldName} must be between ${MIN_LENGTH} and ${MAX_LENGTH} characters long`,
    );
  }
  if (![...trimmed].every((ch) => /\p{L}/u.test(ch))) {
    messages.push(fieldName + " must consist of only letters");
  }
  return messages;
}

export function validatePassword(password, passwordCheck) {
  const messages = [];

  if (password == null || password.trim() === "") {
    messages.push("Password is empty");
    return messages;
  }

  if (password.length < 8) {
    messages.push("Password must be at least 8 characters");
  }
  if (new TextEncoder().encode(password).length > 72) {
    messages.push("Password must be at most 72 UTF8 bytes");
  }
  if (!/\p{Lu}/u.test(password) || !/\p{Ll}/u.test(password)) {
    messages.push(
      "Password must contain a mixture of upper and lower case letters",
    );
  }
  if (!/\p{Nd}/u.test(password)) {
    messages.push("Password must contain at least one number 0-9");
  }
  if (/^[\p{L}\p{N}]+$/u.test(password)) {
    messages.push("Password must contain at least one special character");
  }
  if (password !== passwordCheck) {
    messages.push("Passwords don't match");
  }
  return messages;
}
