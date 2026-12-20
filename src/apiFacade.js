const BASE_URL = import.meta.env.VITE_API_URL;
const LOGIN_ENDPOINT = "/auth/login";
const REGISTER_ENDPOINT = "/auth/register";
const TOKEN_KEY = "jwtToken";
import tokenUtil from "./utils/tokenUtil";

let onUnauthorized = null;

const setOnUnauthorized = (fn) => {
  onUnauthorized = fn;
};

function handleHttpErrors(response) {
  if (response.ok) {
    if (response.status === 204) {
      return null;
    }
    return response.json();
  }
  return response
    .json()
    .catch(() => ({})) //if body isn't JSON use empty object, to prevent crash
    .then((body) =>
      Promise.reject({
        status: response.status,
        message: body.error ?? "Something went wrong (" + response.status + ")",
      }),
    );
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
  return fetch(BASE_URL + LOGIN_ENDPOINT, options)
    .then(handleHttpErrors)
    .then((response) => {
      const jwt = response.token;
      if (!jwt) {
        throw new Error("Login response did not contain a JWT token");
      }
      setToken(jwt);
    });
};

const register = (form) => {
  const options = makeOptions("POST", false, form);
  return fetch(BASE_URL + REGISTER_ENDPOINT, options)
    .then(handleHttpErrors)
    .then(() => {
      return login({ username: form.username, password: form.password });
    });
};

const loggedIn = () => {
  const token = getToken();
  if (!token) {
    return false;
  }
  if (tokenUtil.isTokenExpired(token)) {
    logout();
    return false;
  }
  return true;
};

const logout = () => {
  getToken();
  localStorage.removeItem(TOKEN_KEY);
};

const getUser = () => {
  return loggedIn() ? tokenUtil.getUserFromToken(getToken()) : null;
};

const apiFetch = (endpoint, method = "GET", body = null, auth = true) => {
  const options = makeOptions(method, auth, body);
  return fetch(BASE_URL + endpoint, options).then((response) => {
    if (auth && response.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      if (onUnauthorized) {
        onUnauthorized();
      }
    }
    return handleHttpErrors(response);
  });
};

const getMyStats = () => {
  return apiFetch("/users/me/stats");
};

const getGame = (id) => {
  return apiFetch("/games/" + id);
}

const makeMove = (id, move) => {
  return apiFetch("/games/" + id + "/moves", "POST", move);
}

const resign = (id) => {
  return apiFetch("/games/" + id +"/resign", "POST");
}

const getGameSocketUrl = (id) => {
  const wsBase = BASE_URL.replace("http", "ws");
  return wsBase + "/games/" + id + "/ws?token=" + getToken();
}

const joinQueue = (gameMode) => {
  return apiFetch("/matchmaking", "POST", { gameMode });
}

const getQueueStatus = () => {
  return apiFetch("/matchmaking");
}

const leaveQueue = () => {
  return apiFetch("/matchmaking", "DELETE");
}

const getMyPuzzleStats = () => {
  return apiFetch("/puzzles/stats");
}

const getDailyPuzzle = () => {
  return apiFetch("/puzzles/daily");
}

const playPuzzleMove = (move) => {
  return apiFetch("/puzzles/daily/moves", "POST", move);
}

const fetchUser = (id) => {
  return apiFetch("/users/" + id);
}

const updateUser = (id, data) => {
  return apiFetch("/users/" + id, "PUT", data);
}

const facade = {
  setOnUnauthorized,
  makeOptions,
  setToken,
  getToken,
  loggedIn,
  login,
  logout,
  getUser,
  register,
  apiFetch,
  getMyStats,
  getGame,
  makeMove,
  resign,
  getGameSocketUrl,
  joinQueue,
  getQueueStatus,
  leaveQueue,
  getMyPuzzleStats,
  getDailyPuzzle,
  playPuzzleMove,
  fetchUser,
  updateUser
};

export default facade;
