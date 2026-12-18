import test from "node:test";
import assert from "node:assert/strict";
import { validatePapaOAuthEnvironment, refreshPapaDriveAccessToken } from "../src/oauth.js";
const env = {
  PAPA_GOOGLE_CLIENT_ID: "123456789-testclient.apps.googleusercontent.com",
  PAPA_GOOGLE_CLIENT_SECRET: "server-secret-only",
  PAPA_GOOGLE_REFRESH_TOKEN: "refresh-token-only-server",
  PAPA_DRIVE_ROOT_FOLDER_ID: "PapaPrivateFolder123",
};
test("Papa OAuth environment is accepted", () => assert.equal(validatePapaOAuthEnvironment(env).folderId,env.PAPA_DRIVE_ROOT_FOLDER_ID));
test("missing client secret is refused", () => assert.throws(() => validatePapaOAuthEnvironment({...env,PAPA_GOOGLE_CLIENT_SECRET:""})));
test("missing dedicated folder is refused", () => assert.throws(() => validatePapaOAuthEnvironment({...env,PAPA_DRIVE_ROOT_FOLDER_ID:""})));
test("refresh sends form data only to Google token endpoint", async () => {
  const fetcher = async (url, init) => {
    assert.equal(url,"https://oauth2.googleapis.com/token");
    assert.equal(init.method,"POST");
    assert.equal(init.redirect,"manual");
    assert.equal(init.headers["content-type"],"application/x-www-form-urlencoded");
    const params = new URLSearchParams(init.body);
    assert.equal(params.get("grant_type"),"refresh_token");
    assert.equal(params.get("refresh_token"),env.PAPA_GOOGLE_REFRESH_TOKEN);
    return new Response(JSON.stringify({token_type:"Bearer",access_token:"valid-access-token-123",expires_in:3600}),{status:200});
  };
  const token=await refreshPapaDriveAccessToken(env,{fetcher});
  assert.equal(token.accessToken,"valid-access-token-123");
});
test("Google OAuth rejection fails closed", async () => {
  await assert.rejects(refreshPapaDriveAccessToken(env,{fetcher:async()=>new Response("denied",{status:401})}),/oauth_refresh_failed_401/);
});
test("OAuth response without bearer token is refused", async () => {
  const fetcher=async()=>new Response(JSON.stringify({token_type:"Bearer",expires_in:3600}),{status:200});
  await assert.rejects(refreshPapaDriveAccessToken(env,{fetcher}),/oauth_invalid_token_response/);
});
test("OAuth response with excessive expiry is refused", async () => {
  const fetcher=async()=>new Response(JSON.stringify({token_type:"Bearer",access_token:"valid-access-token-123",expires_in:99999}),{status:200});
  await assert.rejects(refreshPapaDriveAccessToken(env,{fetcher}),/oauth_invalid_token_response/);
});
