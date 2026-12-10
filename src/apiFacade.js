const BASE_URL = import.meta.env.VITE_API_URL;
const LOGIN_ENDPOINT = "/auth/login";
const REGISTER_ENDPOINT = "/auth/register";
const TOKEN_KEY = "jwtToken";

function handleHttpErrors(response) {
  if (!response.ok) {
    return Promise.reject({ status: response.status, fullError: response.json() });
  }
  return response.json();
}

function setToken(jwt) {
  if (typeof window !== "undefined" && jwt) {
    localStorage.setItem(TOKEN_KEY, jwt);
  }
}

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

const makeOptions = (method, addToken, body) => {
  var opts = {
    method: method,
    headers: {
      "Content-type": "application/json",
      Accept: "application/json",
    },
  };
  if (addToken && loggedIn()) {
    opts.headers["Authorization"] = `Bearer ${getToken()}`;
  }
  if (body) {
    opts.body = JSON.stringify(body);
  }
  return opts;
};

const login = (credentials) => {
  const options = makeOptions("POST", false, credentials);
  return fetch(BASE_URL+LOGIN_ENDPOINT, options)
  .then(handleHttpErrors)
  .then((response) => {
    const jwt = response.token;
    if(!jwt){
        throw new Error("Login response did not contain a JWT token");
    }
    setToken(jwt);
  })
}

const register = (form) => {
  const options = makeOptions("POST", false, form);
  return fetch(BASE_URL+REGISTER_ENDPOINT, options)
  .then(handleHttpErrors)
  .then(() => {
    return login({username: form.username, password: form.password})})
}

const loggedIn = () => {
    return !!getToken(); 
}

const logout = () => {
  getToken();
  localStorage.removeItem(TOKEN_KEY);
}

const apiFetch = (endpoint, method = "GET", body = null, auth = true) => {
  const options = makeOptions(method, auth, body);
  return fetch(BASE_URL + endpoint, options)
  .then(handleHttpErrors);
};

const getMyStats = () => {
  return apiFetch("/users/me/stats");
}

const facade = {
  makeOptions,
  setToken,
  getToken,
  loggedIn,
  login,
  logout,
  register,
  apiFetch,
  getMyStats
};

export default facade;
