const decodeToken = (token) => {
  try {
    const payloadPart = token.split(".")[1];
    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const claims = JSON.parse(json);
    return claims;
  } catch {
    return null;
  } //keeps app from breaking if user can't be decoded from token
};

const isTokenExpired = (token) => {
  const claims = decodeToken(token);
  if (!claims) {
    return true;
  }
  if (!claims.exp) {
    return true;
  }
  return claims.exp * 1000 < Date.now(); //times 1000 to get the tokens seconds to milliseconds
};

const getUserFromToken = (token) => {
  const claims = decodeToken(token);
  if (!claims) {
    return null;
  }
  return { id: claims.userId, username: claims.sub, roles: claims.roles };
};

const tokenUtil = {
  isTokenExpired,
  getUserFromToken
}

export default tokenUtil;
