// OAuth Google Drive dédié au Portail Papa.
// Aucun jeton ni secret dans le code ou le dépôt.
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const MAX_TOKEN_AGE_SECONDS = 3600;
const VALID_TOKEN = /^[A-Za-z0-9._~+\/-]{16,8192}$/;
function required(env, key) {
  const value = env?.[key];
  if (typeof value !== "string" || !value.trim() || value !== value.trim())
    throw new Error("oauth_config_missing_" + key);
  return value;
}
export function validatePapaOAuthEnvironment(env) {
  const clientId = required(env, "PAPA_GOOGLE_CLIENT_ID");
  const clientSecret = required(env, "PAPA_GOOGLE_CLIENT_SECRET");
  const refreshToken = required(env, "PAPA_GOOGLE_REFRESH_TOKEN");
  const folderId = required(env, "PAPA_DRIVE_ROOT_FOLDER_ID");
  if (!/^[0-9]+-[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(clientId))
    throw new Error("oauth_invalid_client_id");
  if (clientSecret.length < 8 || refreshToken.length < 16)
    throw new Error("oauth_invalid_credentials");
  if (!/^[A-Za-z0-9_-]{10,128}$/.test(folderId))
    throw new Error("oauth_invalid_folder");
  return { clientId, clientSecret, refreshToken, folderId };
}
export async function refreshPapaDriveAccessToken(env, { fetcher = fetch } = {}) {
  const { clientId, clientSecret, refreshToken } = validatePapaOAuthEnvironment(env);
  const body = new URLSearchParams({
    client_id: clientId, client_secret: clientSecret,
    refresh_token: refreshToken, grant_type: "refresh_token",
  });
  const response = await fetcher(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    redirect: "manual",
  });
  if (!response.ok) throw new Error("oauth_refresh_failed_" + response.status);
  const payload = await response.json();
  if (!payload || payload.token_type !== "Bearer" ||
      typeof payload.access_token !== "string" ||
      !VALID_TOKEN.test(payload.access_token) ||
      !Number.isSafeInteger(payload.expires_in) ||
      payload.expires_in < 60 || payload.expires_in > MAX_TOKEN_AGE_SECONDS)
    throw new Error("oauth_invalid_token_response");
  return { accessToken: payload.access_token, expiresIn: payload.expires_in };
}
