import test from "node:test";
import assert from "node:assert/strict";
import { normalizeEmail, validPortalId, evaluateInvitation } from "../src/activation-policy.js";
test("normalisation des adresses",()=>{assert.equal(normalizeEmail("  TEST@Example.FR "),"test@example.fr");assert.equal(normalizeEmail("not-email"),null);});
test("identifiant portail valide",()=>{assert.equal(validPortalId("papa"),true);assert.equal(validPortalId("../papa"),false);});
test("invitation uniquement pour le portail et le courriel correspondants",()=>{
const invitation={email:"papa@example.fr",portal:"papa",role:"contributor",active:true,expiresAt:new Date(Date.now()+86400000).toISOString()};
assert.deepEqual(evaluateInvitation({email:"PAPA@example.fr",portal:"papa",invitation}),{allowed:true,role:"contributor"});
assert.equal(evaluateInvitation({email:"autre@example.fr",portal:"papa",invitation}).allowed,false);
assert.equal(evaluateInvitation({email:"papa@example.fr",portal:"savignac",invitation}).allowed,false);
assert.equal(evaluateInvitation({email:"papa@example.fr",portal:"papa",invitation:{...invitation,active:false}}).allowed,false);
});
test("expiration et rôle non autorisé",()=>{
assert.equal(evaluateInvitation({email:"papa@example.fr",portal:"papa",invitation:{email:"papa@example.fr",portal:"papa",active:true,expiresAt:"2020-01-01T00:00:00Z"}}).allowed,false);
assert.equal(evaluateInvitation({email:"papa@example.fr",portal:"papa",invitation:{email:"papa@example.fr",portal:"papa",active:true,role:"superadmin"}}).allowed,false);
});

test("invitation historique sans expiration rejetée",()=>{
 const invitation={email:"papa@example.fr",portal:"papa",role:"contributor",active:true};
 assert.equal(evaluateInvitation({email:"papa@example.fr",portal:"papa",invitation}).allowed,false);
});
